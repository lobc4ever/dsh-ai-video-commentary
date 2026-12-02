"""原片混剪：不用解说、不用 TTS，只切原片画面 + 原声，成片整体提速。

两种选段方式
  even      均匀连续：把每一集按比例分成若干块，每块从集内均匀位置起取 5–14 秒连续段。
            段内不切句子，剧情不漏、不跳，靠整体提速压缩时长（默认 1.12×）。
  highlight 高光优先：复用 03-assets.json 里 importance 高的拍（需要先跑完前 5 步）。

输出
  out.mp4 + EDL(json/csv)，片段全部 trim + setpts + atempo，最后 loudnorm 到 -14 LUFS。
"""

from __future__ import annotations

import json
import os
import re
import subprocess
from pathlib import Path

FFMPEG = os.environ.get("DSH_AI_VIDEO_FFMPEG", "ffmpeg")
FFPROBE = os.environ.get("DSH_AI_VIDEO_FFPROBE", "ffprobe")
_NO_WINDOW = 0x08000000 if os.name == "nt" else 0

VCODEC = ["-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p"]
ACODEC = ["-c:a", "aac", "-b:a", "160k", "-ar", "44100", "-ac", "2"]


def _run(args, **kwargs):
    if _NO_WINDOW:
        kwargs.setdefault("creationflags", _NO_WINDOW)
    return subprocess.run(args, **kwargs)


def natural_key(path: str):
    m = re.search(r"(\d+)", os.path.basename(path))
    return (int(m.group(1)) if m else 0, os.path.basename(path))


def probe_duration(path) -> float:
    try:
        out = _run([FFPROBE, "-v", "error", "-show_entries", "format=duration",
                    "-of", "json", str(path)], capture_output=True, timeout=120).stdout
        return float(json.loads(out or b"{}").get("format", {}).get("duration") or 0)
    except Exception:  # noqa: BLE001
        return 0.0


def list_episodes(src_dir: str) -> list[str]:
    exts = {".mp4", ".mov", ".mkv", ".flv", ".m4v", ".webm"}
    files = [p for p in Path(src_dir).glob("*") if p.suffix.lower() in exts and p.is_file()]
    return [str(p) for p in sorted(files, key=natural_key)]


def plan_even(files: list[str], durations: list[float], target_seconds: float,
              seg_min: float, seg_max: float) -> list[dict]:
    """每集均匀取点，段内连续；总时长逼近 target。"""
    total = sum(durations)
    if total <= 0:
        raise RuntimeError("素材时长探测失败")
    if not files:
        raise RuntimeError("目录里没有视频文件")

    # 段长取目标时长 / 预估段数，再按 5–14 秒夹住
    avg = min(seg_max, max(seg_min, 9.0))
    count = max(len(files), int(round(target_seconds / avg)))
    per_ep_counts = []
    for d in durations:
        k = max(1, int(round(count * (d / total))))
        k = min(k, max(1, int(d // seg_min)))
        per_ep_counts.append(k)
    # 按比例修正总段数
    while sum(per_ep_counts) > count + len(files):
        i = per_ep_counts.index(max(per_ep_counts))
        per_ep_counts[i] -= 1
    while sum(per_ep_counts) < count - len(files):
        i = per_ep_counts.index(min(per_ep_counts))
        per_ep_counts[i] += 1

    seg_len = max(seg_min, min(seg_max, target_seconds / max(1, sum(per_ep_counts))))
    rows = []
    for idx, (f, d, k) in enumerate(zip(files, durations, per_ep_counts), 1):
        if d < seg_min + 0.5:
            continue
        for j in range(k):
            start = (d * (j + 0.5) / k) - seg_len / 2.0
            start = max(0.0, min(start, d - seg_len))
            rows.append({"episode": idx, "file": f, "start": round(start, 2),
                         "end": round(min(d, start + seg_len), 2)})
    return rows


def plan_highlight(run_dir: str, target_seconds: float, seg_min: float, seg_max: float) -> list[dict]:
    story = json.loads((Path(run_dir) / "03-assets.json").read_text(encoding="utf-8"))
    state = json.loads((Path(run_dir) / "state.json").read_text(encoding="utf-8"))
    materials = state.get("materials") or []
    beats = [b for b in (story.get("beats") or []) if float(b.get("seconds") or 0) >= seg_min]
    pool = [b for b in beats if int(b.get("importance") or 0) >= 4] or beats
    pool.sort(key=lambda b: (int(b.get("episode") or 1), str(b.get("start") or "")))
    rows, acc = [], 0.0
    for b in pool:
        if acc >= target_seconds:
            break
        ep = int(b.get("episode") or 1)
        idx = max(0, ep - 1)
        f = materials[idx] if idx < len(materials) else (materials[0] if materials else "")
        if not f:
            continue
        start = _stamp(b.get("start"))
        dur = min(seg_max, max(seg_min, float(b.get("seconds") or 0)))
        rows.append({"episode": ep, "file": f, "start": round(start, 2),
                     "end": round(start + dur, 2)})
        acc += dur
    return rows


def _stamp(stamp) -> float:
    parts = str(stamp or "00:00:00,000").replace(".", ",").split(":")
    if len(parts) != 3:
        return 0.0
    try:
        sec, ms = parts[2].split(",")
        return int(parts[0]) * 3600 + int(parts[1]) * 60 + int(sec) + int(ms) / 1000.0
    except Exception:  # noqa: BLE001
        return 0.0


def render(rows: list[dict], out_path: str, work_dir: str, speed: float = 1.12,
           bgm: str = "", bgm_gain_db: float = -26.0, progress=None) -> dict:
    work = Path(work_dir)
    work.mkdir(parents=True, exist_ok=True)
    out_path = str(out_path)
    Path(out_path).parent.mkdir(parents=True, exist_ok=True)
    sp = max(1.0, min(2.0, float(speed or 1.0)))

    parts = []
    for i, r in enumerate(rows, 1):
        dst = work / f"c{i:03d}.mp4"
        t0, t1 = float(r["start"]), float(r["end"])
        vf = (f"trim={t0:.3f}:{t1:.3f},setpts=(PTS-STARTPTS)/{sp:.4f},"
              f"scale=1080:1920:flags=lanczos,setsar=1")
        af = f"atrim={t0:.3f}:{t1:.3f},asetpts=PTS-STARTPTS,atempo={sp:.4f}"
        _run([FFMPEG, "-hide_banner", "-loglevel", "error", "-y", "-i", str(r["file"]),
              "-filter_complex", f"[0:v]{vf}[v];[0:a]{af}[a]",
              "-map", "[v]", "-map", "[a]", *VCODEC, *ACODEC,
              "-movflags", "+faststart", str(dst)], check=True)
        parts.append(str(dst))
        if progress:
            progress(i, len(rows))

    lst = work / "concat.txt"
    lst.write_text("".join("file '" + p.replace("\\", "/") + "'\n" for p in parts), encoding="utf-8")
    raw = work / "concat_raw.mp4"
    _run([FFMPEG, "-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0",
          "-i", str(lst), "-c", "copy", "-movflags", "+faststart", str(raw)], check=True)

    dur = probe_duration(raw)
    fo = max(0.0, dur - 0.6)
    vf = f"fade=t=in:st=0:d=0.30,fade=t=out:st={fo:.2f}:d=0.55,format=yuv420p"
    afade = f"afade=t=in:st=0:d=0.20,afade=t=out:st={fo:.2f}:d=0.55"
    # ffmpeg 直接写受保护目录（桌面/文档根）可能被系统拒绝：先写 work，再用 python 搬到目标
    staged = work / "final.mp4"
    if bgm and Path(bgm).exists():
        gain = max(-60.0, min(0.0, float(bgm_gain_db)))
        filt = (f"[0:a]loudnorm=I=-14:TP=-1.5:LRA=11,{afade}[m];"
                f"[1:a]volume={gain}dB,{afade}[b];[m][b]amix=inputs=2:duration=first:dropout_transition=0[a]")
        _run([FFMPEG, "-hide_banner", "-loglevel", "error", "-y", "-i", str(raw), "-i", bgm,
              "-filter_complex", f"[0:v]{vf}[v];{filt}",
              "-map", "[v]", "-map", "[a]", *VCODEC, *ACODEC,
              "-movflags", "+faststart", str(staged)], check=True)
    else:
        af = f"loudnorm=I=-14:TP=-1.5:LRA=11,{afade}"
        _run([FFMPEG, "-hide_banner", "-loglevel", "error", "-y", "-i", str(raw),
              "-vf", vf, "-af", af, *VCODEC, *ACODEC,
              "-movflags", "+faststart", str(staged)], check=True)
    import shutil
    if Path(staged).resolve() != Path(out_path).resolve():
        shutil.move(str(staged), out_path)

    ok_dur = probe_duration(out_path)
    edl_path = Path(out_path).with_suffix("")
    payload = {"file": out_path, "duration": round(ok_dur, 2), "speed": sp,
               "clips": [{"episode": r["episode"], "start": r["start"], "end": r["end"]} for r in rows]}
    Path(str(edl_path) + "_EDL.json").write_text(json.dumps(payload, ensure_ascii=False, indent=1),
                                                 encoding="utf-8")
    with open(str(edl_path) + "_EDL.csv", "w", encoding="utf-8-sig", newline="") as f:
        f.write("序号,集数,入点(s),出点(s),源时长(s)\n")
        for i, r in enumerate(rows, 1):
            f.write(f"{i},{r['episode']},{r['start']},{r['end']},{round(r['end']-r['start'],2)}\n")
    return {"ok": True, "file": out_path, "duration": round(ok_dur, 2), "clips": len(rows), "speed": sp}


def build(src_dir: str, out_path: str, work_dir: str, target_seconds: float = 210.0,
          speed: float = 1.12, seg_min: float = 5.0, seg_max: float = 14.0,
          mode: str = "even", run_dir: str = "", bgm: str = "", bgm_gain_db: float = -26.0) -> dict:
    if mode == "highlight" and run_dir:
        rows = plan_highlight(run_dir, target_seconds * speed, seg_min, seg_max)
    else:
        files = list_episodes(src_dir)
        durs = [probe_duration(f) for f in files]
        rows = plan_even(files, durs, target_seconds * speed, seg_min, seg_max)
    if not rows:
        raise RuntimeError("没有可剪的片段")
    return render(rows, out_path, work_dir, speed=speed, bgm=bgm, bgm_gain_db=bgm_gain_db)
