"""六段式「产物审核」流程 —— 装在 AI 智能视频解说插件里。

6 个节点（与参考产品一致）：
    1 asr       转录字幕   语音识别
    2 proofread 校对字幕   文本校验
    3 shots     判断视觉片段 内容决策
    4 timeline  分析时间线  视觉理解
    5 plot      理解视频剧情 内容理解（含人物表/事件链事实抽取）
    6 copy      生成解说文案 文案生成

设计约束（为什么这么写）：
    * 只用标准库 + ffmpeg + 本地 ASR 服务 + DSH 本地网关，不 import 本插件的 runner，
      避免把 305KB 的 pipeline 拉进来、也避免依赖 torch/faster-whisper 的导入副作用；
    * 状态机与产物落在 <DATA_ROOT>/review/<runId>/state.json，媒体走宿主的 /media 路由；
    * 长节点由宿主 spawn 本脚本，前端轮询 state。

命令行：
    python review_flow.py <action> --json spec.json
    action ∈ start | stage | verdict | reset | state | list
"""

from __future__ import annotations

import json
import os
import re
import shutil
import subprocess
import sys
import time
import traceback
import urllib.error
import urllib.request
import uuid
from datetime import datetime
from pathlib import Path

from asr_inputs import LANG_MAP, cache_key

# ── 环境 ────────────────────────────────────────────────────────────────────

GATEWAY = (os.environ.get("DSH_AI_VIDEO_GATEWAY") or "http://127.0.0.1:8326/v1").rstrip("/")
GATEWAY_KEY = os.environ.get("DSH_AI_VIDEO_GATEWAY_KEY") or ""
ASR_URL = (os.environ.get("DSH_AI_VIDEO_ASR_URL") or "http://127.0.0.1:7860").rstrip("/")
DATA_ROOT = Path(
    os.environ.get("DSH_AI_VIDEO_ROOT")
    or (Path.home() / "Documents" / "DSH AI视频解说")
)
FFMPEG = os.environ.get("DSH_AI_VIDEO_FFMPEG") or "ffmpeg"
FFPROBE = os.environ.get("DSH_AI_VIDEO_FFPROBE") or "ffprobe"

STAGES = [
    {"key": "asr", "no": 1, "title": "转录字幕", "subtitle": "语音识别", "artifact": "01-transcript.srt"},
    {"key": "shots", "no": 2, "title": "判断视觉片段", "subtitle": "内容决策", "artifact": "02-shots.json"},
    {"key": "assets", "no": 3, "title": "资产确认", "subtitle": "人物 / 关系 / 类型", "artifact": "03-assets.json"},
    {"key": "timeline", "no": 4, "title": "分析时间线", "subtitle": "视觉理解", "artifact": "04-timeline.json"},
    {"key": "plot", "no": 5, "title": "理解视频剧情", "subtitle": "内容理解", "artifact": "05-plot.md"},
    {"key": "copy", "no": 6, "title": "生成解说文案", "subtitle": "文案生成", "artifact": "06-copy.md"},
]
STAGE_KEYS = [s["key"] for s in STAGES]
STAGE_BY_KEY = {s["key"]: s for s in STAGES}

CUE_RE = re.compile(r"(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})")


# ── 基础工具 ────────────────────────────────────────────────────────────────



_NO_WINDOW = 0x08000000 if os.name == "nt" else 0


def _run(args, **kwargs):
    """所有子进程统一从这里走：Windows 上加 CREATE_NO_WINDOW，避免弹控制台。"""
    if _NO_WINDOW:
        kwargs.setdefault("creationflags", _NO_WINDOW)
    return subprocess.run(args, **kwargs)

def _ffmpeg_can_write(directory: Path) -> bool:
    """探测 ffmpeg 能否在该目录落盘（有的机器上 Documents 被受控文件夹访问挡住）。"""
    try:
        directory.mkdir(parents=True, exist_ok=True)
        probe = directory / ".write-probe.png"
        probe.unlink(missing_ok=True)
        result = _run(
            [FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi",
             "-i", "color=c=black:s=32x32:d=0.1", "-frames:v", "1", str(probe)],
            capture_output=True, timeout=60,
        )
        ok = result.returncode == 0 and probe.is_file() and probe.stat().st_size > 0
        probe.unlink(missing_ok=True)
        return ok
    except Exception:  # noqa: BLE001
        return False


def _choose_root() -> Path:
    candidates = []
    explicit = os.environ.get("DSH_AI_VIDEO_REVIEW_ROOT")
    if explicit:
        candidates.append(Path(explicit))
    candidates.append(DATA_ROOT / "review")
    local = os.environ.get("LOCALAPPDATA")
    if local:
        candidates.append(Path(local) / "DSH-AIVideo" / "review")
    candidates.append(Path(__file__).resolve().parent.parent / ".review-runs")
    for candidate in candidates:
        if _ffmpeg_can_write(candidate):
            return candidate
    return candidates[0]


_ROOT_CACHE = None


def _all_roots() -> list[Path]:
    """所有可能的历史根（切换可写目录后老 run 仍能被读到）。"""
    roots: list[Path] = []
    explicit = os.environ.get("DSH_AI_VIDEO_REVIEW_ROOT")
    if explicit:
        roots.append(Path(explicit))
    marker = Path(__file__).resolve().parent.parent / ".review-root"
    try:
        cached = marker.read_text(encoding="utf-8").strip()
        if cached:
            roots.append(Path(cached))
    except Exception:  # noqa: BLE001
        pass
    roots.append(DATA_ROOT / "review")
    local = os.environ.get("LOCALAPPDATA")
    if local:
        roots.append(Path(local) / "DSH-AIVideo" / "review")
    roots.append(Path(__file__).resolve().parent.parent / ".review-runs")
    seen, unique = set(), []
    for root in roots:
        key = str(root).lower()
        if key not in seen:
            seen.add(key)
            unique.append(root)
    return unique


def review_root(create: bool = True) -> Path:
    global _ROOT_CACHE
    if _ROOT_CACHE is None:
        marker = Path(__file__).resolve().parent.parent / ".review-root"
        cached = ""
        try:
            cached = marker.read_text(encoding="utf-8").strip()
        except Exception:  # noqa: BLE001
            cached = ""
        if cached and Path(cached).is_dir() and _ffmpeg_can_write(Path(cached)):
            _ROOT_CACHE = Path(cached)
        else:
            _ROOT_CACHE = _choose_root()
            try:
                marker.write_text(str(_ROOT_CACHE), encoding="utf-8")
            except Exception:  # noqa: BLE001
                pass
    root = _ROOT_CACHE
    if create:
        root.mkdir(parents=True, exist_ok=True)
    return root


def run_dir(run_id: str, create: bool = True) -> Path:
    safe = re.sub(r"[^0-9A-Za-z_.-]", "_", run_id or "") or f"r{int(time.time())}"
    if not create:
        # 读：任一候选根里有就直接用（根漂移后老 run 仍能打开）
        for root in _all_roots():
            candidate = root / safe
            if (candidate / "state.json").is_file():
                return candidate
        for root in _all_roots():
            candidate = root / safe
            if candidate.is_dir():
                return candidate
    path = review_root(create=create) / safe
    if create:
        path.mkdir(parents=True, exist_ok=True)
    return path


def _migrate(state: dict) -> dict:
    """老 run 的 stages 可能少/多键（例如去掉了 proofread、新增了 assets），补齐并丢掉已删节点。"""
    stages = state.get("stages") or {}
    fixed = {}
    for key in STAGE_KEYS:
        fixed[key] = stages.get(key) or {
            "key": key, "status": "pending", "verdict": "pending", "note": "",
            "summary": None, "artifacts": [], "log": [], "seconds": None,
            "startedAt": None, "finishedAt": None, "error": None,
        }
    # 保留旧键里可能有的产物（如 02-corrected.srt 对应已删除的 proofread）
    for key, value in stages.items():
        if key not in fixed and isinstance(value, dict) and value.get("status") == "done":
            fixed.setdefault("_legacy", {})[key] = value
    state["stages"] = fixed
    return state


def load_state(run_id: str) -> dict:
    path = run_dir(run_id, create=False) / "state.json"
    if not path.is_file():
        raise FileNotFoundError(f"找不到这条工作流: {run_id}")
    return _migrate(json.loads(path.read_text(encoding="utf-8")))


def save_state(state: dict) -> None:
    """写 state.json：Windows 上 os.replace 可能被读者/杀软挡住 → 重试，最后就地写。"""
    path = run_dir(state["runId"]) / "state.json"
    text = json.dumps(state, ensure_ascii=False, indent=2)
    tmp = path.with_suffix(".json.tmp")
    for attempt in range(6):
        try:
            tmp.write_text(text, encoding="utf-8")
            os.replace(tmp, path)
            return
        except PermissionError:
            time.sleep(0.08 * (attempt + 1))
        except OSError:
            time.sleep(0.12 * (attempt + 1))
    try:
        path.write_text(text, encoding="utf-8")
    finally:
        try:
            tmp.unlink(missing_ok=True)
        except OSError:
            pass


def public_state(state: dict) -> dict:
    stages = []
    for key in STAGE_KEYS:
        record = state.get("stages", {}).get(key) or {}
        stages.append({**STAGE_BY_KEY[key], **record})
    reviewed = sum(1 for s in stages if s.get("verdict") in {"accurate", "inaccurate"})
    return {
        **{k: v for k, v in state.items() if k != "stages"},
        "stages": stages,
        "counts": {
            "reviewed": reviewed,
            "total": len(STAGES),
            "withArtifact": sum(1 for s in stages if s.get("status") == "done"),
            "inaccurate": sum(1 for s in stages if s.get("verdict") == "inaccurate"),
        },
    }


# ── 网关 LLM ────────────────────────────────────────────────────────────────


def llm_chat(prompt: str, *, system: str = "", json_mode: bool = False,
             temperature: float = 0.3, model: str = "", timeout: int = 240,
             max_tokens: int | None = None) -> str:
    payload = {
        "model": model or os.environ.get("DSH_AI_VIDEO_TEXT_MODEL") or "deepseek-account/deepseek-flash",
        "messages": [{"role": "system", "content": system or "你是一个严谨的影视解说助理。"},
                     {"role": "user", "content": prompt}],
        "temperature": temperature,
    }
    if json_mode:
        payload["response_format"] = {"type": "json_object"}
    if max_tokens:
        payload["max_tokens"] = int(max_tokens)
    request = urllib.request.Request(
        f"{GATEWAY}/chat/completions",
        data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
        headers={"content-type": "application/json", "authorization": f"Bearer {GATEWAY_KEY}"},
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=timeout) as response:
        data = json.loads(response.read().decode("utf-8", "replace"))
    choices = data.get("choices") or []
    if not choices:
        raise RuntimeError(f"网关没返回 choices: {str(data)[:200]}")
    return str((choices[0].get("message") or {}).get("content") or "")


def llm_json(prompt: str, *, system: str = "", temperature: float = 0.2, model: str = "",
             timeout: int = 240, max_tokens: int | None = None) -> dict:
    raw = llm_chat(prompt, system=system, json_mode=True, temperature=temperature,
                   model=model, timeout=timeout, max_tokens=max_tokens).strip()
    raw = re.sub(r"^```(?:json)?\s*", "", raw)
    raw = re.sub(r"\s*```$", "", raw).strip()
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        start, end = raw.find("{"), raw.rfind("}")
        if start != -1 and end > start:
            try:
                return json.loads(raw[start:end + 1])
            except json.JSONDecodeError:
                pass
        raise RuntimeError(f"模型输出不是合法 JSON（长度 {len(raw)}，尾部：…{raw[-200:]}）")


# ── ffmpeg / ffprobe ────────────────────────────────────────────────────────


def probe(path: str) -> dict:
    try:
        result = _run(
            [FFPROBE, "-v", "error", "-show_entries",
             "format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate",
             "-of", "json", path],
            capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=90,
        )
        data = json.loads(result.stdout or "{}")
        info: dict = {"bytes": int((data.get("format") or {}).get("size") or 0)}
        duration = (data.get("format") or {}).get("duration")
        if duration:
            info["duration"] = round(float(duration), 3)
        for stream in data.get("streams") or []:
            if stream.get("codec_type") == "video":
                info["video"] = (f"{stream.get('codec_name')} {stream.get('width')}x{stream.get('height')} "
                                 f"{stream.get('r_frame_rate')}")
        return info
    except Exception as error:  # noqa: BLE001
        return {"error": str(error)}


def extract_audio(video: str, target: Path) -> Path:
    target.parent.mkdir(parents=True, exist_ok=True)
    _run(
        [FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-i", video,
         "-vn", "-ac", "1", "-ar", "16000", str(target)],
        capture_output=True, timeout=1800, check=True,
    )
    return target


def asr_transcribe(audio: Path, language: str = "zh") -> str:
    """打本地 ASR 服务（OpenAI verbose_json 协议），返回 SRT 文本。"""
    boundary = f"----dsh{uuid.uuid4().hex}"
    body = bytearray()
    body += f"--{boundary}\r\n".encode()
    body += b'Content-Disposition: form-data; name="file"; filename="audio.wav"\r\n'
    body += b"Content-Type: audio/wav\r\n\r\n"
    body += audio.read_bytes()
    body += b"\r\n"
    body += f"--{boundary}\r\n".encode()
    body += b'Content-Disposition: form-data; name="language"\r\n\r\n'
    body += language.encode()
    body += b"\r\n"
    body += f"--{boundary}--\r\n".encode()

    request = urllib.request.Request(
        f"{ASR_URL}/asr",
        data=bytes(body),
        headers={"content-type": f"multipart/form-data; boundary={boundary}"},
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=3600) as response:
        data = json.loads(response.read().decode("utf-8", "replace"))
    if data.get("srt"):
        return str(data["srt"])
    segments = data.get("segments") or []
    if not segments:
        raise RuntimeError(f"ASR 没有返回 segments：{str(data)[:200]}")
    return srt_from_segments(segments)




# ── 本地 ASR 服务自愈（7860 没人监听时自动拉起） ────────────────────────────
def _asr_health(timeout: float = 2.0) -> bool:
    try:
        with urllib.request.urlopen(f"{ASR_URL}/health", timeout=timeout) as response:
            return response.status == 200
    except Exception:  # noqa: BLE001
        return False


def _asr_candidates() -> tuple[Path | None, Path | None]:
    """返回 (服务脚本, 启动用的 python)。都找不到就返回 (None, None)。"""
    script_env = os.environ.get("DSH_AI_VIDEO_ASR_SERVICE")
    here = Path(__file__).resolve().parent
    scripts = []
    if script_env:
        scripts.append(Path(script_env))
    for base in (here.parent, here.parent.parent, here.parent.parent.parent):
        scripts.append(base / "dsh-narrato-ai" / "scripts" / "asr-service.py")
    script = next((item for item in scripts if item.is_file()), None)
    if script is None:
        return None, None

    py_env = os.environ.get("DSH_AI_VIDEO_ASR_PYTHON")
    pythons = []
    if py_env:
        pythons.append(Path(py_env))
    # NarratoAI 的 venv 才有 faster-whisper
    for base in (script.parent.parent.parent.parent, script.parent.parent.parent):
        pythons.append(base / "NarratoAI" / ".venv" / "Scripts" / "python.exe")
        pythons.append(base / ".venv" / "Scripts" / "python.exe")
    python = next((item for item in pythons if item.is_file()), Path(sys.executable))
    # 优先 pythonw.exe：连控制台窗口都没有，关了任务栏也看不见
    pythonw = python.with_name("pythonw.exe")
    if pythonw.is_file():
        python = pythonw
    return script, python


def _ensure_asr_service(wait_seconds: float = 45.0) -> tuple[bool, str]:
    """确保 7860 可用；必要时后台拉起服务。返回 (可用, 说明)。"""
    if _asr_health():
        return True, "服务已在运行"
    script, python = _asr_candidates()
    if script is None:
        return False, "找不到 asr-service.py，且 127.0.0.1:7860 没有服务"
    try:
        flags = 0x00000008 | _NO_WINDOW  # DETACHED_PROCESS | CREATE_NO_WINDOW
        subprocess.Popen(
            [str(python), str(script)],
            cwd=str(script.parent.parent),
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
            creationflags=flags,
        )
    except Exception as error:  # noqa: BLE001
        return False, f"启动 ASR 服务失败：{type(error).__name__}: {error}"
    deadline = time.time() + wait_seconds
    while time.time() < deadline:
        time.sleep(1.5)
        if _asr_health():
            return True, f"已自动拉起 ASR 服务（{script.name}）"
    return False, f"ASR 服务启动后 {int(wait_seconds)}s 内仍未就绪"


def asr_transcribe_safe(audio: Path, language: str = "zh", attempts: int = 3) -> str:
    """带自愈的转写：连不上就拉起服务，连接被掐断就重启再试（最多 attempts 次）。"""
    last_error: Exception | None = None
    for index in range(1, attempts + 1):
        ok, why = _ensure_asr_service()
        if not ok:
            last_error = RuntimeError(why)
        else:
            try:
                return asr_transcribe(audio, language=language)
            except Exception as error:  # noqa: BLE001
                last_error = error
                # 连接被重置/拒绝 → 视为服务已死，下一轮会重启
                time.sleep(1.5 * index)
                continue
        time.sleep(1.0 * index)
    raise RuntimeError(
        f"ASR 转写失败（{type(last_error).__name__ if last_error else '未知'}: {last_error}）。"
        f"已尝试 {attempts} 次自动重启；也可在项目里指定现成字幕绕过 ASR"
    ) from last_error

def srt_from_segments(segments: list) -> str:
    def stamp(seconds: float) -> str:
        total_ms = int(round(float(seconds) * 1000))
        hours, total_ms = divmod(total_ms, 3600000)
        minutes, total_ms = divmod(total_ms, 60000)
        secs, ms = divmod(total_ms, 1000)
        return f"{hours:02d}:{minutes:02d}:{secs:02d},{ms:03d}"

    blocks = []
    for index, segment in enumerate(segments, start=1):
        text = str(segment.get("text") or "").strip()
        if not text:
            continue
        blocks.append(f"{len(blocks) + 1}\n{stamp(segment.get('start', 0))} --> {stamp(segment.get('end', 0))}\n{text}\n")
    return "\n".join(blocks)


def scene_cuts(video: str, threshold: float) -> list[float]:
    result = _run(
        [FFMPEG, "-hide_banner", "-nostats", "-i", video,
         "-vf", f"select='gt(scene,{threshold})',showinfo", "-an", "-f", "null", "-"],
        capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=3600,
    )
    return [float(m) for m in re.findall(r"pts_time:([0-9.]+)", result.stderr or "")]


def shots_from_cuts(cuts: list[float], total: float) -> list[dict]:
    bounds = [0.0] + sorted({v for v in cuts if 0.4 < v < total - 0.3}) + [total]
    shots = []
    for index in range(len(bounds) - 1):
        start, end = bounds[index], bounds[index + 1]
        if end - start < 0.35:
            continue
        shots.append({"index": len(shots) + 1, "start": round(start, 3),
                      "end": round(end, 3), "duration": round(end - start, 3)})
    return shots


def detect_scenes(video: str, threshold: float = 0.3) -> tuple[list[dict], float, list[str]]:
    log: list[str] = []
    total = probe(video).get("duration") or 0.0
    if total <= 0:
        raise RuntimeError("读不出视频时长（ffprobe 有问题？）")
    target = max(3, min(60, round(total / 8)))
    best: list[dict] = []
    used = threshold
    tried = set()
    for candidate in [threshold, 0.2, 0.15, 0.1, 0.06, 0.03]:
        candidate = round(float(candidate), 3)
        if candidate in tried:
            continue
        tried.add(candidate)
        shots = shots_from_cuts(scene_cuts(video, candidate), total)
        log.append(f"阈值 {candidate}: {len(shots)} 个镜头")
        if len(shots) >= target:
            log.append(f"采用阈值 {candidate}（目标约 {target} 镜）")
            return shots, candidate, log
        best, used = shots, candidate
    if best:
        log.append(f"已降到 {used} 仍不足，按长镜头 4 秒兜底切碎")
        refined: list[dict] = []
        for shot in best:
            span = shot["duration"]
            pieces = max(1, int(round(span / 4.0)))
            step = span / pieces
            for index in range(pieces):
                start = shot["start"] + index * step
                end = min(shot["end"], start + step)
                refined.append({"index": len(refined) + 1, "start": round(start, 3),
                                "end": round(end, 3), "duration": round(end - start, 3)})
        for index, shot in enumerate(refined, start=1):
            shot["index"] = index
        return refined, used, log
    return best, used, log


def grab_frame(video: str, at: float, target: Path) -> bool:
    target.parent.mkdir(parents=True, exist_ok=True)
    try:
        _run([FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-ss", f"{max(0.0, at):.3f}",
                        "-i", video, "-frames:v", "1", "-q:v", "3", str(target)],
                       capture_output=True, timeout=180, check=True)
        return target.is_file() and target.stat().st_size > 0
    except Exception:  # noqa: BLE001
        return False


# ── SRT ─────────────────────────────────────────────────────────────────────


def parse_srt(text: str) -> list[dict]:
    cues = []
    for block in re.split(r"\n\s*\n", (text or "").replace("\r\n", "\n")):
        match = CUE_RE.search(block)
        if not match:
            continue
        start = (int(match.group(1)) * 3600 + int(match.group(2)) * 60
                 + int(match.group(3)) + int(match.group(4)) / 1000)
        end = (int(match.group(5)) * 3600 + int(match.group(6)) * 60
               + int(match.group(7)) + int(match.group(8)) / 1000)
        body = "\n".join(line for line in block.split("\n")[1:]
                         if not CUE_RE.search(line) and not line.strip().isdigit()).strip()
        cues.append({"start": round(start, 3), "end": round(end, 3), "text": body})
    return cues


def srt_stats(text: str) -> dict:
    cues = parse_srt(text)
    if not cues:
        return {"cues": 0, "chars": 0, "duration": 0.0, "cps": 0.0, "first": "", "last": ""}
    duration = max(cue["end"] for cue in cues)
    chars = sum(len(re.sub(r"\s+", "", cue["text"])) for cue in cues)
    return {"cues": len(cues), "chars": chars, "duration": round(duration, 2),
            "cps": round(chars / duration, 2) if duration else 0.0,
            "first": cues[0]["text"][:40], "last": cues[-1]["text"][:40]}


def read_text(path: Path) -> str:
    for encoding in ("utf-8-sig", "utf-8", "gbk"):
        try:
            return path.read_text(encoding=encoding)
        except UnicodeDecodeError:
            continue
    return path.read_text(encoding="utf-8", errors="replace")


# ── 六个阶段 ────────────────────────────────────────────────────────────────






def strip_beat_tags(text: str) -> str:
    """去掉写稿用的 @bXX 引用标记——它只服务时间线，绝不能进配音和字幕。"""
    return re.sub(r"\s*@b\d+", "", str(text or "")).strip()


def _srt_seconds(stamp: str) -> float:
    match = re.match(r"(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})", str(stamp or ""))
    if not match:
        return 0.0
    hour, minute, second, ms = match.groups()
    return int(hour) * 3600 + int(minute) * 60 + int(second) + int(ms) / 1000.0


def _srt_stamp(value: float) -> str:
    total = max(0, int(round(float(value) * 1000)))
    hour, total = divmod(total, 3600000)
    minute, total = divmod(total, 60000)
    second, ms = divmod(total, 1000)
    return f"{hour:02d}:{minute:02d}:{second:02d},{ms:03d}"


def _shift_srt(body: str, offset: float) -> str:
    """把一段 SRT 的所有时间码整体后移 offset 秒（多集拼接用）。"""
    if offset <= 0:
        return body
    pattern = re.compile(r"(\d{1,2}:\d{2}:\d{2}[,.]\d{1,3})\s*-->\s*(\d{1,2}:\d{2}:\d{2}[,.]\d{1,3})")

    def repl(match):
        start = _srt_seconds(match.group(1)) + offset
        end = _srt_seconds(match.group(2)) + offset
        return f"{_srt_stamp(start)} --> {_srt_stamp(end)}"

    return pattern.sub(repl, body)

def stage_asr(state: dict, out: Path, params: dict) -> tuple[dict, list[str], list[str]]:
    """原片字幕获取：对项目素材逐集转录，合并成一份带「# 视频 N」的台词稿。"""
    log: list[str] = []
    target = out / "01-transcript.srt"
    materials = [str(item) for item in (state.get("materials") or []) if item]
    existing = params.get("srt") or state.get("srt") or ""
    mode = (params.get("asrMode") or state.get("asrMode") or "auto").lower()
    force = mode == "force" or bool(params.get("force"))

    if not materials:
        materials = [state.get("video") or ""] if state.get("video") else []

    if existing and Path(existing).is_file() and not force:
        shutil.copyfile(existing, target)
        log.append(f"使用现成字幕：{existing}")
        origin = "现成字幕"
    else:
        cache_dir = out / "asr-cache"
        cache_dir.mkdir(parents=True, exist_ok=True)
        blocks: list[str] = []
        offsets: list[dict] = []
        offset = 0.0
        total_started = time.time()
        hit = 0
        language = params.get("languageCode") or state.get("languageCode") or "zh"
        language = LANG_MAP.get(language, language)
        for index, material in enumerate(materials, start=1):
            path = Path(material)
            live(100 * (index - 1) / max(1, len(materials)),
                 f"第 {index}/{len(materials)} 集：{path.name}", )
            if not path.is_file():
                log.append(f"  第 {index} 集素材不存在，跳过：{path.name}")
                continue
            key = cache_key(path, ASR_URL, language)
            cached = cache_dir / f"{key}.srt"
            if not force and state.get("reuseAsr", True) and cached.is_file() and cached.stat().st_size:
                body = cached.read_text(encoding="utf-8-sig")
                hit += 1
                log.append(f"  第 {index} 集复用缓存：{path.name}")
            else:
                started = time.time()
                live(100 * (index - 1) / max(1, len(materials)) + 10 / max(1, len(materials)),
                     f"第 {index} 集：抽音频完成，正在语音识别…")
                attempt = cache_dir / uuid.uuid4().hex
                audio = extract_audio(str(path), attempt.with_suffix(".wav"))
                temporary = attempt.with_suffix(".srt.tmp")
                try:
                    body = asr_transcribe_safe(audio, language=language)
                    temporary.write_text(body, encoding="utf-8")
                    temporary.replace(cached)
                finally:
                    audio.unlink(missing_ok=True)
                    temporary.unlink(missing_ok=True)
                log.append(f"  第 {index} 集转写完成 {time.time() - started:.1f}s：{path.name}")
            duration = float(probe(str(path)).get("duration") or 0) or (max(
                (_srt_seconds(m.group(0)) for m in re.finditer(r"\d{1,2}:\d{2}:\d{2}[,.]\d{1,3}", body)), default=0.0))
            body = _shift_srt(body.strip(), offset)
            blocks.append(f"# 视频 {index}: {path.name}\n\n{body}")
            log.append(f"  第 {index} 集从 {_srt_stamp(offset)} 起算（本集 {duration:.1f}s）")
            offsets.append({"index": index, "name": path.name, "offset": round(offset, 3),
                            "duration": round(duration, 3)})
            offset += duration
        if not blocks:
            raise RuntimeError("没有可用素材，无法转录")
        target.write_text("\n\n".join(blocks), encoding="utf-8")
        state["episodeOffsets"] = offsets
        origin = f"本地 ASR（{len(blocks)} 集，缓存命中 {hit}）"
        log.append(f"合并台词稿完成，总用时 {time.time() - started if False else time.time() - total_started:.1f}s")

    stats = srt_stats(read_text(target))
    summary = {
        "来源": origin,
        "字幕条数": stats["cues"],
        "总字数": stats["chars"],
        "覆盖时长": f"{stats['duration']}s",
        "语速": f"{stats['cps']} 字/秒",
        "首条": stats["first"],
        "末条": stats["last"],
    }
    return summary, [str(target)], log


def stage_assets(state: dict, out: Path, params: dict) -> tuple[dict, list[str], list[str]]:
    """资产确认：人物表 + 人物关系 + 类型判定 + 分场 beats（后续步骤都读它）。"""
    log: list[str] = []
    source = out / "01-transcript.srt"
    if not source.is_file():
        raise RuntimeError("先跑第 1 步「转录字幕」")
    subtitles = read_text(source)

    import hashlib  # noqa: PLC0415
    import threading  # noqa: PLC0415
    from concurrent.futures import ThreadPoolExecutor  # noqa: PLC0415

    source_hash = hashlib.sha256(subtitles.encode("utf-8", "replace")).hexdigest()[:16]
    assets_path = out / "03-assets.json"
    facts_path = out / "03-facts.json"

    # 缓存命中：字幕没变就直接复用（重跑秒开）
    if params.get("force") is not True and assets_path.is_file():
        try:
            cached = json.loads(assets_path.read_text(encoding="utf-8"))
            if cached.get("sourceHash") == source_hash:
                live(95, "命中缓存：字幕未变，直接复用上次结果")
                log.append("字幕未变化，复用 03-assets.json / 03-facts.json")
                drama_c = cached.get("drama") or {}
                genre_c = drama_c.get("genre") or {}
                summary_c = {
                    "人物数": len(cached.get("characters") or []),
                    "关系组": len(cached.get("relations") or []),
                    "beats": len(cached.get("beats") or []),
                    "强拍(≥4)": sum(1 for beat in cached.get("beats") or []
                                 if int(beat.get("importance") or 0) >= 4),
                    "类型判定": f"{genre_c.get('primary')}（副 {genre_c.get('secondary')}）",
                    "片头/停点": f"@{drama_c.get('hook_beat')} → @{drama_c.get('cliff_beat')}",
                    "来源": "缓存",
                }
                live(100, "资产确认完成（缓存）")
                return summary_c, [str(assets_path), str(out / "03-assets.md")], log
        except Exception:  # noqa: BLE001
            pass

    gate = threading.Semaphore(3)
    progress = {"facts": 5.0, "story": 5.0}

    def bump(kind: str, value: float, message: str) -> None:
        progress[kind] = max(progress[kind], value)
        overall = 5 + 0.85 * (progress["facts"] + progress["story"]) / 2
        live(overall, message, log_line=message)

    def run_facts():
        try:
            import story_facts  # noqa: PLC0415

            with gate:
                data = story_facts.extract(
                    subtitles, drama=state.get("name") or "", genre=state.get("genre") or "",
                    llm=lambda p, system="", temperature=0.2: llm_json(
                        p, system=system, temperature=temperature, timeout=200),
                    on_log=lambda message: (log.append(message), bump("facts", 60, message)),
                )
            (facts_path).write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
            bump("facts", 100, f"人物/事件事实卡完成：{len(data.get('characters') or [])} 人")
            return data
        except Exception as error:  # noqa: BLE001
            log.append(f"人物/事件事实卡失败（不影响拆场）：{type(error).__name__}: {error}")
            bump("facts", 100, "事实卡失败，继续拆场")
            return None

    def run_story():
        try:
            import story_graph  # noqa: PLC0415

            with gate:
                data = story_graph.extract(
                    subtitles,
                    pictures=[str(params.get("pictures") or [])] if params.get("pictures") else None,
                    llm=lambda p, system="", temperature=0.2: llm_json(
                        p, system=system, temperature=temperature, timeout=300),
                    drama=state.get("name") or "",
                    genre_hint=state.get("genre") or "",
                    on_log=lambda message: (log.append(message), bump("story", 60, message)),
                )
            data["sourceHash"] = source_hash
            (assets_path).write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
            bump("story", 100, f"拆场完成：{len(data.get('beats') or [])} 拍")
            return data
        except Exception as error:  # noqa: BLE001
            log.append(f"拆场失败：{type(error).__name__}: {error}")
            return None

    live(6, "并行抽取：人物/事件事实卡 + 拆场（两路同时跑）")
    with ThreadPoolExecutor(max_workers=2) as pool:
        facts_future = pool.submit(run_facts)
        story_future = pool.submit(run_story)
        facts = facts_future.result()
        story = story_future.result()

    if facts is None:
        facts = {}

    # 拆场失败 → 用事实卡兜底（时间码由台词反查字幕）
    if story is None:
        if not facts and facts_path.is_file():
            try:
                facts = json.loads(facts_path.read_text(encoding="utf-8"))
                log.append("复用磁盘上已存在的 03-facts.json 做兜底")
            except Exception:  # noqa: BLE001
                facts = {}
        if not facts:
            raise RuntimeError("拆场与事实卡都失败，无法继续；检查模型可用性后重试")
        import story_graph  # noqa: PLC0415

        story = story_graph.from_facts(facts, subtitles, drama=state.get("name") or "")
        story["sourceHash"] = source_hash
        assets_path.write_text(json.dumps(story, ensure_ascii=False, indent=2), encoding="utf-8")
        bump("story", 100, f"用事实卡兜底成功：{len(story.get('beats') or [])} 拍")
        log.append("⚠ 拆场失败，已用事实卡兜底（时间码由台词反查）")
    live(85, "生成人读版资产清单")
    drama = story.get("drama") or {}
    genre = drama.get("genre") or {}
    lines = [
        f"# 资产确认 · {state.get('name') or ''}",
        "",
        f"- 类型判定：**{genre.get('primary')}**（副 {genre.get('secondary')}）",
        "- 8 维打分：" + "、".join(f"{item['dimension']}{item['score']}" for item in genre.get("ranked") or []),
        f"- 可用集数：{drama.get('available_episodes')}",
        f"- 片头候选：@{drama.get('hook_beat')}　结尾停点：@{drama.get('cliff_beat')}",
        "",
        "## 人物",
    ]
    for item in story.get("characters") or []:
        aliases = "、".join(item.get("aliases") or []) or "无"
        lines.append(f"- **{item['name']}**（{item.get('role') or '角色待定'}）别名：{aliases}")
        if item.get("identity"):
            lines.append(f"  - 身份：{item['identity']}")
        if item.get("motivation"):
            lines.append(f"  - 动机：{item['motivation']}")
        if item.get("evidence"):
            lines.append(f"  - 依据：「{item['evidence']}」")
    lines.append("")
    lines.append("## 人物关系")
    by_id = {item["id"]: item for item in story.get("characters") or []}
    for item in story.get("relations") or []:
        left = (by_id.get(item.get("a")) or {}).get("name", item.get("a"))
        right = (by_id.get(item.get("b")) or {}).get("name", item.get("b"))
        lines.append(f"- {left} – {right}：{item.get('type')}（{item.get('note')}）")
    lines.append("")
    lines.append("## 分场 beats（按重要度）")
    for beat in sorted(story.get("beats") or [], key=lambda b: b.get("importance", 0), reverse=True)[:24]:
        star = "★" * int(beat.get("importance") or 0)
        lines.append(f"- `{beat['id']}` [{beat['start'][:8]}–{beat['end'][:8]} {beat.get('seconds')}s] {star} "
                     f"{beat.get('what')}　「{beat.get('line')}」（{beat.get('type')}/{beat.get('emotion')}）")
    if facts and facts.get("conflict"):
        lines.append("")
        lines.append("## 核心冲突")
        lines.append(str(facts["conflict"]))
    (out / "03-assets.md").write_text("\n".join(lines), encoding="utf-8")

    summary = {
        "人物数": len(story.get("characters") or []),
        "关系组": len(story.get("relations") or []),
        "beats": len(story.get("beats") or []),
        "强拍(≥4)": sum(1 for beat in story.get("beats") or [] if int(beat.get("importance") or 0) >= 4),
        "类型判定": f"{genre.get('primary')}（副 {genre.get('secondary')}）",
        "片头/停点": f"@{drama.get('hook_beat')} → @{drama.get('cliff_beat')}",
    }
    live(100, f"资产确认完成：{summary['人物数']} 人 / {summary['关系组']} 组关系 / {summary['类型判定']}")
    return summary, [str(out / "03-assets.json"), str(out / "03-assets.md")], log


def stage_proofread(state: dict, out: Path, params: dict) -> tuple[dict, list[str], list[str]]:
    log: list[str] = []
    source = out / "01-transcript.srt"
    if not source.is_file():
        raise RuntimeError("先跑第 1 步「转录字幕」")
    cues = parse_srt(read_text(source))
    if not cues:
        raise RuntimeError("字幕里没有可解析的条目")
    live(15, f"读到 {len(cues)} 条字幕，准备送模型校对")

    listing = "\n".join(f"{index}. {cue['text']}" for index, cue in enumerate(cues, start=1))
    started = time.time()
    data = llm_json(
        "这是 ASR 转写的字幕逐条文本。请只修正明显的同音/近音错字、专有名词、断句错误，"
        "**不要改写语气、不要增删信息、保持条数不变**。\n\n"
        f"{listing}\n\n"
        f'输出 JSON：{{"lines": ["修正后的第1条", "修正后的第2条", …]}}，数组长度必须等于 {len(cues)}。',
        system="你是专业字幕校对员，只做最小改动。",
    )
    live(85, f"模型返回 {len(data.get('lines') or [])} 条，正在比对差异")
    fixed = data.get("lines")
    if not isinstance(fixed, list) or len(fixed) != len(cues):
        raise RuntimeError(f"模型返回条数不符（期望 {len(cues)}，实际 {len(fixed) if isinstance(fixed, list) else 'N/A'}）")

    changes = [{"index": index, "before": cue["text"], "after": str(new).strip()}
               for index, (cue, new) in enumerate(zip(cues, fixed), start=1)
               if str(new).strip() and str(new).strip() != cue["text"]]

    def stamp(seconds: float) -> str:
        total_ms = int(round(float(seconds) * 1000))
        hours, total_ms = divmod(total_ms, 3600000)
        minutes, total_ms = divmod(total_ms, 60000)
        secs, ms = divmod(total_ms, 1000)
        return f"{hours:02d}:{minutes:02d}:{secs:02d},{ms:03d}"

    blocks = []
    for index, cue in enumerate(cues, start=1):
        text = str(fixed[index - 1]).strip() or cue["text"]
        blocks.append(f"{index}\n{stamp(cue['start'])} --> {stamp(cue['end'])}\n{text}\n")
    target = out / "02-corrected.srt"
    target.write_text("\n".join(blocks), encoding="utf-8")
    (out / "02-diff.json").write_text(json.dumps(changes, ensure_ascii=False, indent=2), encoding="utf-8")
    log.append(f"校对完成，用时 {time.time() - started:.1f}s")

    summary = {
        "条数": f"{len(cues)} → {len(cues)}",
        "改动条数": len(changes),
        "改动率": f"{(len(changes) / len(cues) * 100):.1f}%",
        "示例": "；".join(f"{c['before']} → {c['after']}" for c in changes[:3]) or "（无改动）",
    }
    return summary, [str(target), str(out / "02-diff.json")], log


def stage_shots(state: dict, out: Path, params: dict) -> tuple[dict, list[str], list[str]]:
    """逐集检测 → 时间码按集偏移合并 → 一条覆盖全片的镜头表。"""
    threshold = float(params.get("sceneThreshold") or state.get("sceneThreshold") or 0.3)
    materials = [str(item) for item in (state.get("materials") or []) if item]
    if not materials:
        video = state.get("video") or ""
        materials = [video] if video else []
    materials = [item for item in materials if Path(item).is_file()]
    if not materials:
        raise RuntimeError("缺少源视频")

    offsets = {item.get("name"): float(item.get("offset") or 0.0) for item in (state.get("episodeOffsets") or [])}
    log: list[str] = []
    all_shots: list[dict] = []
    used_all: list[float] = []
    started = time.time()
    total_seconds = 0.0
    for index, material in enumerate(materials, start=1):
        name = Path(material).name
        live(5 + 85 * (index - 1) / max(1, len(materials)),
             f"第 {index}/{len(materials)} 集：检测切点（scene>{threshold}）")
        offset = offsets.get(name, total_seconds)
        try:
            shots, used, lines = detect_scenes(material, threshold)
        except Exception as error:  # noqa: BLE001
            log.append(f"  第 {index} 集检测失败：{type(error).__name__}: {error}")
            continue
        info = probe(material)
        duration = float(info.get("duration") or 0)
        total_seconds = max(total_seconds, offset + duration)
        used_all.append(used)
        ep_match = re.match(r"^(\d+)\.[A-Za-z0-9]+$", name)
        ep_num = int(ep_match.group(1)) if ep_match else index
        for shot in shots:
            all_shots.append({
                "index": 0,
                "episode": ep_num,
                "source": name,
                "start": round(offset + shot["start"], 3),
                "end": round(offset + shot["end"], 3),
                "duration": shot["duration"],
                "localStart": shot["start"],
            })
        log.append(f"  第 {index} 集：{len(shots)} 镜（阈值 {used}，本集 {duration:.1f}s）")

    if not all_shots:
        raise RuntimeError("没切出镜头")
    all_shots.sort(key=lambda shot: shot["start"])
    for number, shot in enumerate(all_shots, start=1):
        shot["index"] = number
    live(90, f"共切出 {len(all_shots)} 个镜头（{len(materials)} 集），写入镜头表")

    target = out / "02-shots.json"
    target.write_text(json.dumps({
        "materials": materials, "threshold": used_all[0] if used_all else threshold,
        "totalSeconds": round(total_seconds, 3), "shots": all_shots,
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    durations = [shot["duration"] for shot in all_shots]
    summary = {
        "镜头数": len(all_shots),
        "集数": len(materials),
        "平均镜头长": f"{sum(durations) / len(durations):.2f}s",
        "最短/最长": f"{min(durations):.2f}s / {max(durations):.2f}s",
        "总时长": f"{round(total_seconds, 1)}s",
        "采用阈值": used_all[0] if used_all else threshold,
        "耗时": f"{time.time() - started:.0f}s",
        "判定规则": f"逐集 scene>{threshold} 切点，时间码按集累计偏移",
    }
    return summary, [str(target)], log


def stage_timeline(state: dict, out: Path, params: dict) -> tuple[dict, list[str], list[str]]:
    video = state.get("video") or ""
    shots_path = out / "02-shots.json"
    if not shots_path.is_file():
        raise RuntimeError("先跑第 3 步「判断视觉片段」")
    shots = json.loads(shots_path.read_text(encoding="utf-8")).get("shots") or []
    if not shots:
        raise RuntimeError("镜头表为空")

    use_vlm = params.get("vlm")
    if use_vlm is None:
        use_vlm = bool(state.get("vlm", True))
    max_shots = int(params.get("maxShots") or 24)
    picked = shots if len(shots) <= max_shots else [
        shots[round(i * (len(shots) - 1) / (max_shots - 1))] for i in range(max_shots)
    ]
    frames_dir = out / "frames"
    frames = []
    for position, shot in enumerate(picked, start=1):
        live(5 + 60 * (position - 1) / max(1, len(picked)), f"抽帧 {position}/{len(picked)}")
        mid = (shot["start"] + shot["end"]) / 2
        target = frames_dir / f"shot_{shot['index']:03d}.jpg"
        if grab_frame(video, mid, target):
            frames.append(target)
            shot["frame"] = str(target)
    log = [f"抽帧 {len(frames)}/{len(picked)} 张 → frames/"]

    captions: list[str] = []
    if use_vlm and frames:
        try:
            import base64  # noqa: PLC0415

            started = time.time()
            batch = int(params.get("vlmBatch") or 6)
            batch_total = max(1, (len(frames) + batch - 1) // batch)
            for cursor in range(0, len(frames), batch):
                live(70 + 25 * (cursor // batch) / batch_total,
                     f"视觉描述 第 {cursor // batch + 1}/{batch_total} 批")
                chunk = frames[cursor:cursor + batch]
                content = [{"type": "text",
                            "text": (f"这是同一段视频按时间顺序拍的 {len(chunk)} 张关键帧。逐张用一句话描述画面里发生了什么"
                                     f"（谁在做什么、什么环境），不要评价。严格输出 {len(chunk)} 行，"
                                     f"每行以「第N张：」开头，行数必须等于图片数。")}]
                for frame in chunk:
                    encoded = base64.b64encode(frame.read_bytes()).decode()
                    content.append({"type": "image_url",
                                    "image_url": {"url": f"data:image/jpeg;base64,{encoded}"}})
                payload = {
                    "model": os.environ.get("DSH_AI_VIDEO_VISION_MODEL") or "deepseek-account/deepseek-flash",
                    "messages": [{"role": "user", "content": content}],
                    "temperature": 0.2,
                }
                request = urllib.request.Request(
                    f"{GATEWAY}/chat/completions",
                    data=json.dumps(payload).encode("utf-8"),
                    headers={"content-type": "application/json",
                             "authorization": f"Bearer {GATEWAY_KEY}"},
                    method="POST",
                )
                with urllib.request.urlopen(request, timeout=300) as response:
                    data = json.loads(response.read().decode("utf-8", "replace"))
                text = str(((data.get("choices") or [{}])[0].get("message") or {}).get("content") or "")
                lines = [line.strip() for line in text.splitlines() if line.strip()]
                if len(lines) == len(chunk):
                    captions.extend(lines)
                elif len(chunk) == 1:
                    captions.append(lines[0] if lines else "")
                else:
                    captions.append(text.strip())
                    captions.extend([""] * (len(chunk) - 1))
            log.append(f"视觉描述完成，用时 {time.time() - started:.1f}s（{sum(1 for c in captions if c)} 段）")
        except Exception as error:  # noqa: BLE001
            log.append(f"视觉描述失败，降级为纯镜头表：{type(error).__name__}: {error}")

    for index, shot in enumerate(picked):
        if index < len(captions) and captions[index]:
            shot["picture"] = re.sub(r"^第?\s*\d+\s*张?\s*[：:]\s*", "", captions[index]).strip()[:120]

    target = out / "04-timeline.json"
    target.write_text(json.dumps({"video": video, "shots": picked, "vlm": use_vlm},
                                 ensure_ascii=False, indent=2), encoding="utf-8")
    summary = {
        "覆盖镜头": f"{len(picked)}/{len(shots)}",
        "抽帧": len(frames),
        "画面描述": sum(1 for shot in picked if shot.get("picture")),
        "时间轴总长": f"{round(sum(s['duration'] for s in shots), 2)}s",
        "示例": "；".join(f"{s['start']:.1f}s {s.get('picture', '（无描述）')[:24]}" for s in picked[:3]),
    }
    return summary, [str(target), str(frames_dir)], log


def stage_plot(state: dict, out: Path, params: dict) -> tuple[dict, list[str], list[str]]:
    source = out / "02-corrected.srt"
    if not source.is_file():
        source = out / "01-transcript.srt"
    if not source.is_file():
        raise RuntimeError("先跑第 1 步「转录字幕」")
    subtitles = read_text(source)
    log: list[str] = []

    live(5, "抽取人物/事件事实卡…")
    facts = None
    use_facts = params.get("useFacts")
    if use_facts is None:
        use_facts = bool(state.get("useFacts", True))
    if use_facts:
        try:
            import story_facts  # noqa: PLC0415

            facts = story_facts.extract(
                subtitles,
                drama=state.get("name") or "",
                genre=state.get("genre") or "",
                llm=llm_json,
                on_log=log.append,
            )
            (out / "05-facts.json").write_text(json.dumps(facts, ensure_ascii=False, indent=2), encoding="utf-8")
        except Exception as error:  # noqa: BLE001
            log.append(f"人物/事件抽取失败（继续剧情分析）：{type(error).__name__}: {error}")

    live(65, "写剧情分析（人物/冲突/分集事件链）…")
    started = time.time()
    plot = llm_chat(
        "下面是短剧/影视的字幕全文，请写一份**可用于写解说文案**的剧情分析：\n"
        "1) 人物与关系（谁是谁、谁想干什么）2) 核心冲突与阻碍 3) 分集事件链（按顺序）\n"
        "4) 关键转折与名场面（引原台词）5) 还没揭晓的悬念。\n"
        "只用字幕支持的事实，不要编造；输出 markdown，不超过 1200 字。\n\n"
        f"<subtitles>\n{subtitles[:24000]}\n</subtitles>",
        system="你是短剧剧本统筹，只依据字幕说话。",
        temperature=0.3,
        timeout=300,
    )
    log.append(f"剧情分析完成，用时 {time.time() - started:.1f}s")

    if facts:
        try:
            import story_facts  # noqa: PLC0415

            plot = plot + "\n\n---\n" + story_facts.render_facts_block(facts, limit_chars=6000)
        except Exception:  # noqa: BLE001
            pass

    # ② 拆场：把字幕变成可挂靠的 beats（时间码吸附到真实字幕边界）+ 类型 8 维打分
    story = None
    existing = out / "03-assets.json"
    if existing.is_file():
        try:
            story = json.loads(existing.read_text(encoding="utf-8"))
            log.append(f"复用第 3 步资产确认的 {len(story.get('beats') or [])} 拍")
        except Exception:  # noqa: BLE001
            story = None
    try:
        import story_graph  # noqa: PLC0415

        if story is None:
            story = story_graph.extract(
                subtitles,
                pictures=[str(shot.get("picture")) for shot in (params.get("pictures") or [])][:8],
                llm=llm_json,
                drama=state.get("name") or "",
                genre_hint=state.get("genre") or "",
                on_log=log.append,
            )
        live(55, f"拆场完成：{len(story.get('beats') or [])} 拍")
        (out / "05b-story.json").write_text(
            json.dumps(story, ensure_ascii=False, indent=2), encoding="utf-8"
        )
    except Exception as error:  # noqa: BLE001
        log.append(f"拆场失败（继续出剧情分析）：{type(error).__name__}: {error}")
    target = out / "05-plot.md"
    target.write_text(plot, encoding="utf-8")

    summary = {}
    if facts:
        summary.update({
            "人物数": len(facts.get("characters") or []),
            "分集数": len(facts.get("episodes") or []),
            "事件拍数": sum(len(e.get("beats") or []) for e in facts.get("beats") or []),
            "一致性告警": len(facts.get("warnings") or []),
            "人物": "、".join(str(c.get("name")) for c in (facts.get("characters") or [])[:8]),
        })
    summary.update({"字数": len(plot), "行数": len(plot.splitlines())})
    if story:
        genre = (story.get("drama") or {}).get("genre") or {}
        summary.update({
            "分场 beats": len(story.get("beats") or []),
            "关系组": len(story.get("relations") or []),
            "强拍(≥4)": (story.get("coverage") or {}).get("strong"),
            "钩子拍": (story.get("coverage") or {}).get("hook"),
            "类型判定": f"{genre.get('primary')}（副 {genre.get('secondary')}）",
            "片头/停点": f"@{(story.get('drama') or {}).get('hook_beat')} → @{(story.get('drama') or {}).get('cliff_beat')}",
        })
    arts = [str(target)]
    if story:
        arts.append(str(out / "05b-story.json"))
    return summary, arts, log


def stage_copy(state: dict, out: Path, params: dict) -> tuple[dict, list[str], list[str]]:
    plot_path = out / "05-plot.md"
    if not plot_path.is_file():
        raise RuntimeError("先跑第 5 步「理解视频剧情」")
    plot = read_text(plot_path)
    source = out / "02-corrected.srt"
    if not source.is_file():
        source = out / "01-transcript.srt"
    subtitles = read_text(source) if source.is_file() else ""
    log: list[str] = []

    # ── 解说字数自动确认：按 skill v3 反推 ────────────────────────────────────
    # 成片秒数（按集数查 skill 的体量表）→ 旁白 N = T × (1 − 原片占比) → 字数 = N × 4.5
    # 原片占比由 project 配置给，夹在 skill 的 5%–10%；占比越低，同样时长需要的解说法越多。
    copy_model = str(params.get("copyModel") or state.get("copyModel") or "").strip()
    if copy_model:
        log.append(f"脚本生成模型：{copy_model}")
    else:
        log.append(f"脚本生成模型：{os.environ.get('DSH_AI_VIDEO_TEXT_MODEL') or 'deepseek-account/deepseek-flash'}（默认）")

    word_count = 0 if params.get("wordCountAuto") else int(params.get("wordCount") if params.get("wordCount") is not None else (state.get("wordCount") or 0))
    skill_block = ""
    if not word_count:
        try:
            import sys as _sys

            _sys.path.insert(0, str(Path(__file__).parent))
            from skill_duanju import skill_v3 as _skill  # noqa: PLC0415

            mats = state.get("materials") or []
            src_seconds = sum(float(m.get("duration") or 0) for m in mats if isinstance(m, dict))
            raw_ratio = state.get("originalRatio")
            ratio = _skill.clamp_ratio(raw_ratio if raw_ratio not in (None, "") else _skill.RATIO_DEFAULT)

            # 先看内容：第 1 步的字幕量 + 第 5 步拆出来的剧情拍数
            dialogue_chars = len(re.findall(r"[\u4e00-\u9fa5]", subtitles))
            story_for_count = None
            for candidate in ("03-assets.json", "05b-story.json"):
                path_c = out / candidate
                if path_c.is_file():
                    try:
                        story_for_count = json.loads(path_c.read_text(encoding="utf-8"))
                        break
                    except Exception:  # noqa: BLE001
                        story_for_count = None
            beat_list = (story_for_count or {}).get("beats") or []
            strong_beats = sum(1 for b in beat_list if int(b.get("importance") or 0) >= 4)

            plan = _skill.plan_from_content(
                episodes=len(mats) or None, source_seconds=src_seconds,
                dialogue_chars=dialogue_chars, beats=len(beat_list),
                strong_beats=strong_beats, ratio=ratio,
            )
            word_count = int(plan["chars"])
            skill_block = "\n\n" + _skill.prompt_block(plan)
            log.append(_skill.describe(plan))
            log.append(f"字数推导：{('；'.join(plan.get('derivation') or [])) or '按体量上限'}")
            if raw_ratio not in (None, "") and _skill.clamp_ratio(raw_ratio) != float(raw_ratio):
                log.append(f"原片占比 {raw_ratio}% 按 skill 夹到 {_skill.clamp_ratio(raw_ratio)*100:.0f}%")
            log.append(
                f"  原片配额：{plan['clipSeconds']:.0f}s ≈ {plan['clipCount']} 段"
                f"（单段 3–6s，间隔 ≥{_skill.GAP_IDEAL}s）；强拍 {strong_beats} 个"
            )
        except Exception as error:  # noqa: BLE001
            word_count = 500
            log.append(f"字数自动失败，回落 500 字：{type(error).__name__}: {error}")

    facts_block = ""
    if (out / "05-facts.json").is_file():
        try:
            import story_facts  # noqa: PLC0415

            facts_block = story_facts.render_facts_block(
                json.loads((out / "05-facts.json").read_text(encoding="utf-8")), limit_chars=3600
            )
            log.append("已注入人物/事件事实卡")
        except Exception as error:  # noqa: BLE001
            log.append(f"事实卡读取失败（忽略）：{type(error).__name__}: {error}")

    style = str(params.get("style") or state.get("style") or "")
    technique = str(params.get("technique") or state.get("technique") or "")
    instructions = []
    if style:
        instructions.append(f"口吻要求：{style}")
    if technique:
        instructions.append(f"结构要求：{technique}")
    prompt = (
        "根据剧情分析与字幕，写一份可直接配音的**竖屏短视频解说文案**。\n"
        f"目标字数：{word_count} 字。\n"
        "要求：开头 2 句必须抓住人；句子短、适合断句配音；只用事实卡里出现过的统一称呼；"
        "不要编号、不要小标题、不要解释。\n"
        + ("\n" + "\n".join(instructions) if instructions else "")
        + (facts_block or "")
        + f"\n\n<plot>\n{plot[:8000]}\n</plot>\n<subtitles>\n{subtitles[:12000]}\n</subtitles>"
    )
    styles = params.get("styles") or state.get("styles") or []
    if not styles:
        styles = [style] if style else [""]

    story_path = out / "03-assets.json"
    if not story_path.is_file():
        story_path = out / "05b-story.json"
    story = json.loads(story_path.read_text(encoding="utf-8")) if story_path.is_file() else None
    story_block = ""
    background_block = ""
    if story:
        import story_graph  # noqa: PLC0415

        story_block = story_graph.render_beat_block(story, limit=28)
        background_block = story_graph.render_background_block(story)

    variants = []
    artifacts: list[str] = []
    started = time.time()
    for index, item in enumerate(styles, start=1):
        label = str(item).strip()
        live(100 * (index - 1) / max(1, len(styles)), f"第 {index}/{len(styles)} 版：{label or '默认'} 写稿…")
        try:
            import script_spec  # noqa: PLC0415

            outcome = script_spec.generate(
                lambda prompt_text, system="", temperature=0.9: llm_chat(
                    prompt_text, system=system, temperature=temperature, model=copy_model, timeout=300
                ),
                story_block=story_block + (f"\n\n口吻要求：{label}" if label else ""),
                extra=skill_block,          # skill 硬规则放在剧情积木之前，权重更高
                background_block=background_block,
                subtitles=subtitles,
                characters=[str(item.get("name")) for item in (story.get("characters") or [])],
                style=label,
                technique=str(params.get("technique") or state.get("technique") or ""),
                word_count=word_count,
                target_chars=word_count,
                attempts=2,
            )

            # ── skill 合规自检：不合格就带着问题清单重写一次 ──────────────
            # 光把规则塞进 prompt 不够（实测 21 集只写 1134 字，skill 要 1739），
            # 必须检查产出，并把违规项指名道姓丢回去让它改。
            try:
                from skill_duanju import skill_v3 as _skill_check  # noqa: PLC0415

                plan_for_check = plan if isinstance(locals().get("plan"), dict) else _skill_check.plan(
                    episodes=len(state.get("materials") or []) or None)
                text_now = str(((outcome or {}).get("variants") or [{}])[0].get("text") or "")
                issues = _skill_check.checklist(text_now, plan_for_check) if text_now else []
                if issues:
                    detail = "；".join("%s：%s" % (item.get("rule"), item.get("detail")) for item in issues[:6])
                    log.append(f"skill 自检不合格 → 重写一次：{detail}")
                    retry_block = "\n\n【上一版不合格，必须改掉】\n" + "\n".join(
                        "- %s：%s" % (item.get("rule"), item.get("detail")) for item in issues[:8])
                    outcome = script_spec.generate(
                        lambda prompt_text, system="", temperature=0.9: llm_chat(
                            prompt_text, system=system, temperature=temperature, model=copy_model, timeout=300
                        ),
                        story_block=story_block + (f"\n\n口吻要求：{label}" if label else ""),
                        extra=(skill_block or "") + retry_block,
                        background_block=background_block,
                        subtitles=subtitles,
                        characters=[str(item.get("name")) for item in (story.get("characters") or [])],
                        style=label,
                        technique=str(params.get("technique") or state.get("technique") or ""),
                        word_count=word_count,
                        target_chars=word_count,
                        attempts=2,
                    )
                    text_after = str(((outcome or {}).get("variants") or [{}])[0].get("text") or "")
                    left = _skill_check.checklist(text_after, plan_for_check) if text_after else []
                    log.append("重写后：" + ("合格" if not left else
                                            "仍有 %d 项（%s）" % (len(left), "；".join(str(i.get("rule")) for i in left[:4]))))
            except Exception as error:  # noqa: BLE001
                log.append(f"skill 自检跳过：{type(error).__name__}: {error}")
            body = outcome["text"]
            story_summary = str(outcome.get("summary") or "").strip()
            check = outcome["check"]
            tries = outcome["tries"]
        except Exception as error:  # noqa: BLE001
            log.append(f"  第 {index} 版走规格引擎失败，回退直出：{type(error).__name__}: {error}")
            body = llm_chat(prompt, system="你是成熟的短剧解说文案作者。", temperature=0.95, model=copy_model, timeout=300).strip()
            story_summary = ""
            check, tries = {"ok": False, "issues": [{"rule": "回退", "detail": str(error)}], "stats": {}}, 1
        # 可见文案清掉 @bXX；「每句挂哪一拍」单独存进 JSON 的 beatSeq
        beat_seq = re.findall(r"@(b\d+)", body)
        clean_body = strip_beat_tags(body)
        sentences = [s for s in re.split(r"[。！？!?\n]+", clean_body) if s.strip()]
        key = re.sub(r"[^0-9A-Za-z\u4e00-\u9fa5]+", "_", label)[:24] or f"v{index}"
        variant_file = out / f"06-copy-{key}.md"
        header = f"【题材】{story_summary}\n\n" if story_summary else ""
        variant_file.write_text(header + clean_body, encoding="utf-8")
        artifacts.append(str(variant_file))
        variants.append({
            "key": key,
            "style": label or "插件默认",
            "summary": story_summary,
            "chars": len(re.sub(r"\s+", "", body)),
            "sentences": len(sentences),
            "opening": (sentences[0][:60] + "。") if sentences else "",
            "ending": (sentences[-1][-40:] + "。") if sentences else "",
            "beatSeq": beat_seq,
            "issues": check.get("issues") or [],
            "pass": bool(check.get("ok")),
            "tries": tries,
            "stats": check.get("stats") or {},
            "file": str(variant_file),
            "text": body,
        })
        log.append(f"  第 {index}/{len(styles)} 版（{label or '默认'}）：{variants[-1]['chars']} 字，"
                   f"规则 {'全过' if check.get('ok') else f'剩 {len(check.get(chr(105)+chr(115)+chr(115)+chr(117)+chr(101)+chr(115)) or [])} 条'}，{tries} 稿")
    log.append(f"多风格文案完成，用时 {time.time() - started:.1f}s")

    manifest = out / "06-copy.json"
    manifest.write_text(json.dumps(variants, ensure_ascii=False, indent=2), encoding="utf-8")
    artifacts.append(str(manifest))
    first = variants[0] if variants else None
    summary = {
        "版本数": len(variants),
        "规则全过": sum(1 for item in variants if item.get("pass")),
        "风格": "、".join(v["style"] for v in variants),
        "字数": "、".join(str(v["chars"]) for v in variants),
        "首版开头": first["opening"] if first else "",
        "提示": "选中一版后点「用这份开渲」，会写回项目 script_review.json 并交给插件渲染链",
    }
    return summary, artifacts, log


STAGE_IMPL = {"asr": stage_asr, "assets": stage_assets, "shots": stage_shots,
              "timeline": stage_timeline, "plot": stage_plot, "copy": stage_copy}


# ── 动作 ────────────────────────────────────────────────────────────────────



# ── 实时进度（给前端进度条用） ──────────────────────────────────────────────
_LIVE = {"runId": "", "stage": ""}


def live(percent: float, message: str, *, log_line: str = "") -> None:
    """把「当前进度 + 正在做什么」写进 state.json；失败不影响主流程。"""
    run_id = _LIVE.get("runId") or ""
    key = _LIVE.get("stage") or ""
    if not run_id or key not in STAGE_BY_KEY:
        return
    try:
        state = load_state(run_id)
        record = state["stages"][key]
        record["progress"] = max(0, min(100, round(float(percent), 1)))
        record["message"] = str(message)[:120]
        record["updatedAt"] = datetime.now().isoformat(timespec="seconds")
        if log_line:
            record.setdefault("log", []).append(str(log_line)[:200])
        save_state(state)
    except Exception:  # noqa: BLE001
        return




def _pid_alive(pid: int) -> bool:
    if not pid:
        return False
    try:
        out = _run(["tasklist", "/FI", f"PID eq {pid}", "/NH"],
                             capture_output=True, text=True, encoding="utf-8",
                             errors="replace", timeout=15).stdout
        return str(pid) in (out or "")
    except Exception:  # noqa: BLE001
        return False




def _heartbeat(run_id: str, key: str, stop_event, interval: float = 20.0) -> None:
    """长任务心跳：定期刷新 updatedAt，避免被 idle 收尸误判。"""
    while not stop_event.wait(interval):
        try:
            state = load_state(run_id)
            record = state["stages"].get(key) or {}
            if record.get("status") != "running":
                return
            record["updatedAt"] = datetime.now().isoformat(timespec="seconds")
            save_state(state)
        except Exception:  # noqa: BLE001
            continue

def _reap_stale(state: dict, *, max_idle: float = 1800.0) -> bool:
    """running 但进程已退出、或超过 max_idle 秒没有任何更新 → 判失败，避免界面永远卡住。"""
    changed = False
    now = time.time()
    for key, record in (state.get("stages") or {}).items():
        if not isinstance(record, dict) or record.get("status") != "running":
            continue
        pid = int(record.get("pid") or 0)
        stamp = record.get("updatedAt") or record.get("startedAt") or ""
        idle = 0.0
        if stamp:
            try:
                idle = now - datetime.fromisoformat(stamp).timestamp()
            except ValueError:
                idle = 0.0
        alive = _pid_alive(pid) if pid else False
        if pid and alive:
            continue  # 进程还活着，绝不收尸
        if pid or idle > max_idle:
            record["status"] = "failed"
            record["error"] = ("进程已退出（可能被系统/杀软中断，或写 state 失败；"
                               f"详见 {run_dir(state['runId'], create=False).name}/stage-{key}.log）"
                               if pid else f"超过 {int(max_idle)}s 无进展")
            record.setdefault("log", []).append(f"⚠ {record['error']}")
            record["finishedAt"] = datetime.now().isoformat(timespec="seconds")
            changed = True
    if changed:
        try:
            save_state(state)
        except Exception:  # noqa: BLE001
            pass
    return changed

def action_start(spec: dict) -> dict:
    run_id = spec.get("runId") or f"r{datetime.now():%m%d%H%M%S}-{uuid.uuid4().hex}"
    materials = [str(item) for item in (spec.get("materials") or []) if item]
    video = str(spec.get("video") or "")
    if not video and materials:
        video = materials[0]
    if not video or not Path(video).is_file():
        raise FileNotFoundError(f"源视频不存在: {video or '（未提供）'}")
    directory_name = re.sub(r"[^0-9A-Za-z_.-]", "_", run_id)
    if directory_name in ("", ".", ".."):
        raise ValueError("工作流标识无效")
    root = review_root()
    if any((candidate / directory_name).exists() for candidate in _all_roots()):
        raise FileExistsError(f"工作流已存在: {run_id}")
    (root / directory_name).mkdir(exist_ok=False)
    state = {
        "runId": run_id,
        "createdAt": datetime.now().isoformat(timespec="seconds"),
        "projectId": spec.get("projectId") or "",
        "materials": materials,
        "styles": spec.get("styles") or ([spec["style"]] if spec.get("style") else []),
        "video": video,
        "srt": spec.get("srt") or "",
        "name": spec.get("name") or Path(video).stem,
        "genre": spec.get("genre") or "",
        # 字数自动：前端传 wordCountAuto 时存 0，第 6 步按实际素材集数与实测语速现算
        "wordCount": 0 if spec.get("wordCountAuto") else int(spec.get("wordCount") or 500),
        "style": spec.get("style") or "",
        "copyModel": str(spec.get("copyModel") or "").strip(),
        "technique": spec.get("technique") or "",
        "vlm": bool(spec.get("vlm", True)),
        "useFacts": bool(spec.get("useFacts", True)),
        "sceneThreshold": float(spec.get("sceneThreshold") or 0.3),
        "asrMode": spec.get("asrMode") or "auto",
        "reuseAsr": spec.get("reuseAsr", True),
        "languageCode": spec.get("languageCode") or "zh",
        "stages": {key: {"key": key, "status": "pending", "verdict": "pending", "note": "",
                         "summary": None, "artifacts": [], "log": [], "seconds": None,
                         "startedAt": None, "finishedAt": None, "error": None} for key in STAGE_KEYS},
    }
    save_state(state)
    return {"ok": True, "runId": run_id, "state": public_state(state)}


def action_stage(spec: dict) -> dict:
    run_id, key = spec.get("runId") or "", (spec.get("stage") or "").strip()
    if key not in STAGE_BY_KEY:
        raise ValueError(f"未知阶段: {key}")
    state = load_state(run_id)
    out = run_dir(run_id)
    _reap_stale(state)
    state = load_state(run_id)
    record = state["stages"][key]
    if record["status"] == "running":
        raise RuntimeError("这一步正在跑")
    _LIVE["runId"], _LIVE["stage"] = run_id, key
    import threading as _threading  # noqa: PLC0415

    stop_event = _threading.Event()
    _threading.Thread(target=_heartbeat, args=(run_id, key, stop_event), daemon=True).start()
    record.update({"status": "running", "verdict": "pending", "error": None, "log": [],
                   "progress": 0.0, "message": "开始", "pid": os.getpid(),
                   "startedAt": datetime.now().isoformat(timespec="seconds"),
                   "updatedAt": datetime.now().isoformat(timespec="seconds"),
                   "finishedAt": None})
    save_state(state)

    started = time.time()
    try:
        summary, artifacts, log = STAGE_IMPL[key](state, out, spec)
        record.update({"status": "done", "summary": summary, "artifacts": artifacts, "log": log,
                       "seconds": round(time.time() - started, 2),
                       "finishedAt": datetime.now().isoformat(timespec="seconds")})
    except Exception as error:  # noqa: BLE001
        stop_event.set()
        record.update({"status": "failed", "error": f"{type(error).__name__}: {error}",
                       "log": [f"失败：{type(error).__name__}: {error}", traceback.format_exc()[-1200:]],
                       "seconds": round(time.time() - started, 2),
                       "finishedAt": datetime.now().isoformat(timespec="seconds")})
        save_state(state)
        return {"ok": False, "runId": run_id, "stage": key, "error": record["error"],
                "state": public_state(state)}
    stop_event.set()
    record["progress"] = 100.0
    record["message"] = "完成"
    record["pid"] = None
    _LIVE["runId"], _LIVE["stage"] = "", ""
    try:
        save_state(state)
    except Exception as error:  # noqa: BLE001
        # 收尾写盘失败也不能让节点停在 running
        record["status"] = "done"
        record["error"] = None
        try:
            save_state(state)
        except Exception:  # noqa: BLE001
            pass
    return {"ok": True, "runId": run_id, "stage": key, "state": public_state(state)}


def action_verdict(spec: dict) -> dict:
    run_id, key = spec.get("runId") or "", (spec.get("stage") or "").strip()
    verdict = (spec.get("verdict") or "").strip()
    if key not in STAGE_BY_KEY:
        raise ValueError(f"未知阶段: {key}")
    if verdict not in {"pending", "accurate", "inaccurate"}:
        raise ValueError("verdict 只能是 pending / accurate / inaccurate")
    state = load_state(run_id)
    record = state["stages"][key]
    if verdict != "pending" and record["status"] != "done":
        raise RuntimeError("还没产物，先跑这一步再审核")
    record["verdict"] = verdict
    record["note"] = str(spec.get("note") or "")
    record["reviewedAt"] = datetime.now().isoformat(timespec="seconds")
    save_state(state)
    return {"ok": True, "runId": run_id, "state": public_state(state)}


def action_reset(spec: dict) -> dict:
    run_id, key = spec.get("runId") or "", (spec.get("stage") or "").strip()
    state = load_state(run_id)
    keys = [key] if key in STAGE_BY_KEY else STAGE_KEYS
    for item in keys:
        state["stages"][item] = {"key": item, "status": "pending", "verdict": "pending", "note": "",
                                 "summary": None, "artifacts": [], "log": [], "seconds": None,
                                 "startedAt": None, "finishedAt": None, "error": None}
    save_state(state)
    return {"ok": True, "runId": run_id, "state": public_state(state)}


def action_apply(spec: dict) -> dict:
    """把某风格版本落成项目可渲的 script_review.json（{title, lines}）。"""
    run_id = spec.get("runId") or ""
    state = load_state(run_id)
    out = run_dir(run_id)
    manifest = out / "06-copy.json"
    if not manifest.is_file():
        raise RuntimeError("先跑第 6 步「生成解说文案」")
    variants = json.loads(manifest.read_text(encoding="utf-8"))
    if not variants:
        raise RuntimeError("没有可用的文案版本")
    want = str(spec.get("style") or "").strip()
    chosen = next((item for item in variants if item.get("style") == want), variants[0])
    body = strip_beat_tags(chosen.get("text") or "")
    sentences = [s.strip() for s in re.split(r"(?<=[。！？!?])\s*", body) if s.strip()]
    lines = []
    for s in sentences:
        clean = strip_beat_tags(s).strip()
        if not re.search(r"[\u4e00-\u9fa5A-Za-z0-9]", clean):
            continue
        lines.append(clean if clean[-1] in "。！？!?" else clean + "。")
    title = (sentences[0][:28] + "…") if sentences else (state.get("name") or "")
    title = strip_beat_tags(title) or (state.get("name") or "")

    payload = {"title": title, "lines": lines, "style": chosen.get("style"),
               "runId": run_id, "createdAt": datetime.now().isoformat(timespec="seconds")}
    target = out / "script_review.json"
    target.write_text(json.dumps(payload, ensure_ascii=False, indent=1), encoding="utf-8")

    # 项目目录里也放一份：render-from-review 读的是 <project>/output/script_review.json
    applied_to = ""
    project_dir = str(spec.get("projectDir") or "")
    if project_dir:
        output_dir = Path(project_dir) / "output"
        output_dir.mkdir(parents=True, exist_ok=True)
        (output_dir / "script_review.json").write_text(
            json.dumps(payload, ensure_ascii=False, indent=1), encoding="utf-8"
        )
        applied_to = str(output_dir / "script_review.json")

    # 同一份文案的「文案 ↔ 画面」对应表也一起落盘：渲染端按它剪，成片才和预览一致。
    # 放在这里而不是宿主，是因为 Python 后端每次请求都是新进程，改完立即生效。
    pinned_path = ""
    try:
        cmap = action_copy_map({"runId": run_id, "style": chosen.get("style") or ""})
        rows = [{key: row.get(key) for key in
                 ("no", "path", "t", "text", "episode", "beat", "frameFrom", "epName")}
                for row in (cmap.get("rows") or [])]
        if rows:
            pinned = {"runId": run_id, "style": cmap.get("style") or "", "rows": rows,
                      "filmSeconds": cmap.get("seconds"), "ratio": cmap.get("ratio")}
            targets = [out / "pinned_shots.json"]
            if project_dir:
                targets.append(Path(project_dir) / "output" / "pinned_shots.json")
            for target in targets:
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_text(json.dumps(pinned, ensure_ascii=False, indent=1), encoding="utf-8")
            pinned_path = str(targets[-1])
    except Exception as error:  # noqa: BLE001
        pinned_path = f"failed: {type(error).__name__}: {error}"

    return {"ok": True, "runId": run_id, "style": chosen.get("style"),
            "lines": len(lines), "chars": len(re.sub(r"\s+", "", body)),
            "scriptReview": applied_to or str(target), "title": title, "text": body,
            "pinned": pinned_path}


def action_plan(spec: dict) -> dict:
    """把选中的文案排成 EDL：CLIP/COVER 时间轴 + 8 条验收 + BGM 建议。"""
    run_id = spec.get("runId") or ""
    state = load_state(run_id)
    out = run_dir(run_id)
    manifest = out / "06-copy.json"
    if not manifest.is_file():
        raise RuntimeError("先跑第 6 步「生成解说文案」")
    variants = json.loads(manifest.read_text(encoding="utf-8"))
    want = str(spec.get("style") or "").strip()
    chosen = next((item for item in variants if item.get("style") == want), variants[0])
    body = chosen.get("text") or ""

    story_path = out / "03-assets.json"
    if not story_path.is_file():
        story_path = out / "05b-story.json"
    story = json.loads(story_path.read_text(encoding="utf-8")) if story_path.is_file() else {"beats": []}

    import bgm_map  # noqa: PLC0415
    import timeline  # noqa: PLC0415

    lines = timeline.split_lines(body)
    beat_seq = chosen.get("beatSeq") or []
    if beat_seq:
        for index, line in enumerate(lines):
            if index < len(beat_seq):
                line["beat"] = beat_seq[index]
    # skill v3：原片只占 5%–10%，配置超了按 skill 夹住（与文案字数的口径保持一致）
    try:
        from skill_duanju import skill_v3 as _skill  # noqa: PLC0415

        ratio = _skill.clamp_ratio(spec.get("originalRatio") or state.get("originalRatio")
                                   or _skill.RATIO_DEFAULT * 100)
    except Exception:  # noqa: BLE001
        ratio = float(spec.get("originalRatio") or state.get("originalRatio") or 8) / 100.0
    plan = timeline.build_edl(lines, story, target_ratio=ratio,
                              rate=float(spec.get("rate") or 4.06))
    checks = timeline.check_edl(plan, story)
    csv_text = timeline.to_csv(plan)

    (out / "06-edl.csv").write_text(csv_text, encoding="utf-8-sig")
    (out / "06-plan.json").write_text(
        json.dumps({"plan": plan, "checks": checks, "style": chosen.get("style")},
                   ensure_ascii=False, indent=2), encoding="utf-8")

    drama = story.get("drama") or {}
    genre = drama.get("genre") or {}
    bgm = bgm_map.pick(genre.get("scores"), primary=genre.get("primary") or "",
                       secondary=genre.get("secondary") or "")
    cues = bgm_map.cues_for(story)
    (out / "07-bgm.json").write_text(
        json.dumps({"patch": bgm["patch"], "note": bgm["note"], "cues": cues},
                   ensure_ascii=False, indent=2), encoding="utf-8")

    return {
        "ok": all(item["ok"] for item in checks),
        "runId": run_id,
        "style": chosen.get("style"),
        "total": plan["total"],
        "original": plan["original"],
        "ratio": plan["ratio"],
        "targetRatio": plan["targetRatio"],
        "rows": len(plan["rows"]),
        "checks": checks,
        "bgm": bgm["note"],
        "edl": str(out / "06-edl.csv"),
    }


# ── 文案 ↔ 画面：定位每一句该配哪一帧 ─────────────────────────────────────

def build_episode_index(state: dict, materials: list[str]) -> dict:
    """episode 编号 → {path, offset, duration}。

    **按文件名里的数字匹配**，不看素材数组下标：素材通常是字典序排的
    （1.mp4、10.mp4、11.mp4…），按下标取会把第 10 集当成第 2 集。
    """
    offsets: dict[str, tuple[float, float]] = {}
    for item in state.get("episodeOffsets") or []:
        name = str(item.get("name") or "").strip().lower()
        if name:
            offsets[name] = (float(item.get("offset") or 0.0), float(item.get("duration") or 0.0))

    index: dict[int, dict] = {}
    extras: list[dict] = []
    for position, raw in enumerate(materials, start=1):
        path = str(raw)
        name = Path(path).name
        offset, duration = offsets.get(name.lower(), (0.0, 0.0))
        entry = {"path": path, "offset": offset, "duration": duration, "name": name, "position": position}
        # 只认「1.mp4 / 02.mkv」这种纯数字文件名 = 剧集；
        # 「人生没有兜底_原声混剪_v1.mp4」这类混剪不是剧集，抽帧会抽到混剪上。
        if re.match(r"^(\d+)\.[A-Za-z0-9]+$", name):
            number = int(re.match(r"^(\d+)\.", name).group(1))
            entry["episode"] = number
            index.setdefault(number, entry)
        else:
            extras.append(entry)
    index["#extras"] = extras
    return index


def pick_episode_entry(index: dict, episode: int) -> dict | None:
    """按集号取素材；超界（如混剪被算成第 22/23 集）钳到最近的剧集。"""
    numbers = sorted(key for key in index if isinstance(key, int))
    if not numbers:
        return None
    if episode in index:
        return index[episode]
    return index[min(numbers, key=lambda number: abs(number - episode))]


def load_transcript_cues(out: Path) -> list[tuple[float, str]]:
    """读合并字幕 → [(全局开始秒, 去标点的文本)]，用来按台词反查真实时间码。"""
    for name in ("02-corrected.srt", "01-transcript.srt"):
        path = out / name
        if not path.is_file():
            continue
        text = read_text(path)
        cues: list[tuple[float, str]] = []
        for block in re.split(r"\n\s*\n", text):
            block_lines = [ln for ln in block.splitlines() if ln.strip()]
            if len(block_lines) < 2:
                continue
            timing = CUE_RE.search(block_lines[1]) if CUE_RE.match(block_lines[1]) else CUE_RE.search(block)
            if not timing:
                continue
            start = _srt_seconds(timing.group(0))
            body = " ".join(block_lines[2:]) if timing is block_lines[1] else ""
            cues.append((start, re.sub(r"[^\u4e00-\u9fa5A-Za-z0-9]", "", body or " ".join(block_lines[2:]))))
        if cues:
            return cues
    return []


def _find_line_time(needle: str, cues: list[tuple[float, str]],
                    low: float, high: float) -> float | None:
    """在本集时间窗内找这句台词；找不到再全局找；再不济用前 8 字近似。"""
    if not needle:
        return None
    for start, text in cues:
        if needle in text and (not high or low <= start < high):
            return start
    for start, text in cues:
        if needle in text:
            return start
    short = needle[:8]
    if len(short) >= 4:
        for start, text in cues:
            if short in text and (not high or low <= start < high):
                return start
    return None



# ── 文案句 → 字幕条（直接匹配，不再经过「剧情拍」这层）────────────────────
#
# 之前是「句子 → 剧情拍 → 拍的台词 → 字幕时间码」，跳三次；
# 而文案是改写过的话（"通知书都到手了，你说不去？" vs 台词"这大学我不上了"），
# 语义相同但字面不同，第三跳必然漂到别的场景。改成直接和全片字幕比字面：


def build_cue_weights(cues: list) -> dict:
    """每个 2-gram 的稀有度：满片都出现的（我/你/了）权重低，专名/物件权重高。"""
    import math
    freq: dict[str, int] = {}
    for _start, text in cues:
        for i in range(len(text) - 1):
            gram = text[i:i + 2]
            if gram.strip():
                freq[gram] = freq.get(gram, 0) + 1
    total = max(1, len(cues))
    return {gram: math.log(1.0 + total / (1.0 + count)) for gram, count in freq.items()}


def score_sentence(sentence: str, cue_text: str, weights: dict) -> float:
    """句子与一条字幕的重合分：稀有 2-gram 命中加权累计。"""
    if not sentence or not cue_text:
        return 0.0
    score = 0.0
    for i in range(len(sentence) - 1):
        gram = sentence[i:i + 2]
        if gram.strip() and gram in cue_text:
            score += weights.get(gram, 1.0)
    return score


def beat_global_time(beat: dict, ep_index: dict, cues: list) -> float:
    """一拍在**整片时间轴**上的秒数（剧情顺序先验，用来圈定搜索窗口）。"""
    episode = int(beat.get("episode") or 0)
    entry = pick_episode_entry(ep_index, episode) or {}
    offset = float(entry.get("offset") or 0.0)
    duration = float(entry.get("duration") or 0.0)
    needle = re.sub(r"[^\u4e00-\u9fa5A-Za-z0-9]", "", str(beat.get("line") or ""))
    found = _find_line_time(needle, cues, offset, offset + duration if duration else 0.0)
    if found is not None:
        return float(found)                       # 已经是全局秒
    return offset + _srt_seconds(beat.get("start") if isinstance(beat.get("start"), str) else 0)


def build_story_cues(cues: list, spans: list) -> list:
    """把「全局秒」的字幕换成**剧情顺序**的清单：[(集号, 集内秒, 文本)]。

    关键：合并字幕的时间轴是按素材文件名拼的（1,10,11,…,19,2,20,21,3…），
    不是剧情顺序。必须先按集号重排，否则"时间单调"等于强迫画面
    按 1→10→11→…→2 跳，剧情必然错乱（这就是「大部分不匹配」的根源）。
    """
    story = []
    for start_time, text in cues:
        episode, entry, local = locate_global(spans, float(start_time))
        if not entry or not entry.get("path"):
            continue
        story.append((int(episode), float(local), text))
    story.sort(key=lambda item: (item[0], item[1]))
    return story


def match_sentences_to_cues(sentences: list, cues: list, priors: list = None,
                            span: float = 0.0) -> list:
    """文案句 → 剧情顺序里的 (集号, 集内秒, 字幕, 来源)。

    cues 必须已经按**剧情顺序**排好（build_story_cues），这里只做一次
    「顺序不得回退」约束下的全局最优字面对齐（DP），再把对不上的句子
    在前后锚点之间均匀插值补位，保证画面既顺着剧情又铺满全片。
    """
    n, m = len(sentences), len(cues)
    if not n or not m:
        return [None] * n
    weights = build_cue_weights([(item[1], item[2]) for item in cues])

    literal = [[0.0] * m for _ in range(n)]
    for i, sentence in enumerate(sentences):
        row = literal[i]
        for j in range(m):
            row[j] = score_sentence(sentence, cues[j][2], weights)

    NEG = -1e18
    dp = [[NEG] * m for _ in range(n)]
    dp[0] = list(literal[0])
    for i in range(1, n):
        run = NEG
        prev, cur, row = dp[i - 1], literal[i], dp[i]
        for j in range(m):
            if prev[j] > run:
                run = prev[j]
            if run > NEG / 2:
                row[j] = run + cur[j]

    last = max(range(m), key=lambda j: dp[n - 1][j])
    route = [0] * n
    cursor = last
    for i in range(n - 1, -1, -1):
        route[i] = cursor
        if i:
            prev = dp[i - 1]
            best_j, best_v = 0, NEG
            for j in range(cursor + 1):
                if prev[j] > best_v:
                    best_j, best_v = j, prev[j]
            cursor = best_j

    final: list = [None] * n
    kind: list = [""] * n
    for i in range(n):
        if literal[i][route[i]] >= 1.0:
            final[i] = route[i]
            kind[i] = "cue"

    anchors = [(i, final[i]) for i in range(n) if final[i] is not None]
    if anchors:
        first_i, first_j = anchors[0]
        for i in range(first_i):
            final[i], kind[i] = first_j, "near"
        for index in range(len(anchors) - 1):
            left_i, left_j = anchors[index]
            right_i, right_j = anchors[index + 1]
            if right_i - left_i > 1:
                span_j = max(0, right_j - left_j)
                for k in range(left_i + 1, right_i):
                    final[k] = int(round(left_j + (k - left_i) / (right_i - left_i) * span_j))
                    kind[k] = "near"
        last_i, last_j = anchors[-1]
        for i in range(last_i + 1, n):
            final[i], kind[i] = last_j, "near"
    else:
        for i in range(n):
            final[i] = min(m - 1, int(round((i + 0.5) / n * m)))
            kind[i] = "near"

    prev_j = -1
    for i in range(n):
        if final[i] is None:
            final[i] = max(prev_j, 0)
        if final[i] < prev_j:
            final[i] = prev_j
        prev_j = final[i]

    out = []
    for i in range(n):
        item = cues[final[i]]
        out.append((item[0], item[1], item[2], kind[i]))
    return out


def build_episode_spans(ep_index: dict) -> list:
    """[(集号, 起始全局秒, 时长, 素材条目)]，按起始排序，用来把全局秒换算回某一集。"""
    spans = []
    for key, entry in ep_index.items():
        if not isinstance(key, int):
            continue
        offset = float(entry.get("offset") or 0.0)
        duration = float(entry.get("duration") or 0.0)
        spans.append((int(key), offset, duration, entry))
    spans.sort(key=lambda item: item[1])
    return spans


def locate_global(spans: list, moment: float):
    """全局秒 → (集号, 素材条目, 集内秒)。落在集尾之后按最近一集收口。"""
    if not spans:
        return 0, None, 0.0
    for number, offset, duration, entry in spans:
        if offset <= moment < offset + max(duration, 0.1):
            return number, entry, max(0.0, moment - offset)
    nearest = min(spans, key=lambda item: abs(item[1] - moment))
    number, offset, duration, entry = nearest
    local = max(0.0, min(moment - offset, max(0.0, duration - 0.3)))
    return number, entry, local


def assign_beats(lines: list, ordered: list) -> list:
    """给每一句分配一拍画面，**保证画面随剧情单调向前**。

    第 6 步产出的 beatSeq 不可全信：实测 127 句里只出现 3 个不同的拍
    （写稿时模型只在开头几句打了 @bXX），照抄会让后 88 句全挤在前 3 集。
    规则：
      · beatSeq 只覆盖很少几拍（< 句数 30%）→ 视为退化，按句序均匀铺满整条时间线；
      · 否则尊重 beatSeq，但"往回跳"时用位置映射兜住，保持单调不减。
    """
    n, m = len(lines), len(ordered)
    if not m:
        return [None] * n
    pos_of = {str(beat.get("id")): index for index, beat in enumerate(ordered)}
    wanted = [str((line or {}).get("beat") or "") for line in lines]
    distinct = len({w for w in wanted if w})
    degenerate = distinct < max(3, int(n * 0.3))

    def overlap(text: str, beat: dict) -> int:
        """句子与该拍的文字重合度（2-gram 命中数）——用来在同段里挑更像的那一拍。"""
        body = "".join(str(beat.get(key) or "") for key in ("line", "title", "what"))
        if not body:
            return 0
        grams = {text[i:i + 2] for i in range(len(text) - 1)}
        return sum(1 for g in grams if g and g in body)

    assigned: list = []
    last = -1
    for index, want in enumerate(wanted):
        if not degenerate and want in pos_of and pos_of[want] >= last:
            position = pos_of[want]
        else:
            position = int(round(index * (m - 1) / max(1, n - 1)))
            position = max(position, last)

        # 位置只是粗定位：在 ±2 拍内按文字重合度挑最像的（不能往回跳，保证单调）
        text = str((lines[index] or {}).get("text") or "")
        if text:
            low = max(last, position - 2, 0)
            high = min(m - 1, position + 2)
            best, best_score = position, overlap(text, ordered[min(position, m - 1)])
            for probe in range(low, high + 1):
                score = overlap(text, ordered[probe])
                if score > best_score:
                    best, best_score = probe, score
            position = max(last, best)

        last = position
        assigned.append(ordered[min(position, m - 1)])
    return assigned


def _beat_order_key(beat: dict, ep_index: dict, cues: list) -> tuple:
    """拍在时间线上的位置：优先用台词反查到的真实时间，其次用它自己的时间码。"""
    episode = int(beat.get("episode") or 0)
    entry = ep_index.get(episode) or {}
    offset = float(entry.get("offset") or 0.0)
    duration = float(entry.get("duration") or 0.0)
    found = _find_line_time(re.sub(r"[^\u4e00-\u9fa5A-Za-z0-9]", "", str(beat.get("line") or "")),
                            cues, offset, offset + duration if duration else 0.0)
    if found is not None:
        return (episode, found)
    # 不要用 timeline._seconds：那个模块只在别的函数里局部 import，
    # 模块层没有 timeline，反查不到台词时会 NameError（文案↔画面直接 400）。
    try:
        raw = _srt_seconds(beat.get("start")) if isinstance(beat.get("start"), str) \
            else float(beat.get("start") or 0.0)
    except (TypeError, ValueError):
        raw = 0.0
    return (episode, raw)


def resolve_beat_frame(beat: dict, episode: int, ep_index: dict,
                       cues: list[tuple[float, str]]) -> tuple[str, float, str, int]:
    """一拍 → (素材路径, 集内秒数, 定位来源)。

    优先用 beat.line 在字幕里反查（第 5 步的 beat.start 经常是占位值 00:00:00,000，
    76/110 拍就是 0，按它抽帧会全部落在每集第 1 个镜头上）。
    """
    entry = pick_episode_entry(ep_index, episode)
    if not entry:
        return "", 0.0, "none", 0
    real_episode = int(entry.get("episode") or episode)
    path = entry["path"]
    offset = entry["offset"]
    duration = entry["duration"] or 0.0
    limit = max(0.0, duration - 0.3) if duration else 0.0

    found = _find_line_time(re.sub(r"[^\u4e00-\u9fa5A-Za-z0-9]", "", str(beat.get("line") or "")),
                            cues, offset, offset + duration if duration else 0.0)
    if found is not None:
        # 命中的字幕时间是**全片**时间码：由它反推属于哪一集，
        # 不能沿用 beat.episode——跨集命中时会把时间夹到错误那一集的片尾。
        spans = build_episode_spans(ep_index)
        ep_of_cue, entry_of_cue, local_of_cue = locate_global(spans, float(found))
        if entry_of_cue and entry_of_cue.get("path"):
            limit_of_cue = max(0.0, float(entry_of_cue.get("duration") or 0.0) - 0.3)
            return (str(entry_of_cue.get("path") or ""),
                    round(min(local_of_cue, limit_of_cue) if limit_of_cue else local_of_cue, 2),
                    "line", int(ep_of_cue))
        local = found - offset
        if local < 0:
            local = found          # 字幕已是集内时间
        return path, round(min(max(local, 0.0), limit) if limit else max(local, 0.0), 2), "line", real_episode

    # 不要用 timeline._seconds：那个模块只在别的函数里局部 import，
    # 模块层没有 timeline，反查不到台词时会 NameError（文案↔画面直接 400）。
    try:
        raw = _srt_seconds(beat.get("start")) if isinstance(beat.get("start"), str) \
            else float(beat.get("start") or 0.0)
    except (TypeError, ValueError):
        raw = 0.0
    if raw > 0:
        local = raw - offset if (duration and raw > duration + 1) else raw
        return path, round(min(max(local, 0.0), limit) if limit else max(local, 0.0), 2), "beat", real_episode
    return path, 0.0, "none", real_episode




def llm_align_groups(group_texts: list, cues_story: list,
                     ordered_beats: list = None, ep_index: dict = None,
                     raw_cues: list = None) -> list:
    """让模型把每一段解说指到原片的具体台词/拍点位置（段级语义对齐）。

    结合「原片台词」与「第 5 步剧情拍点（动作/事件/台词）」做语义对齐，
    避免纯动作描写在对话字幕里找不到而退化成按比例瞎猜。
    返回与 group_texts 等长的 cue_story 下标列表；失败返回空列表（调用方走兜底）。
    """
    if not group_texts or not cues_story:
        return []
    try:
        # 把第 5 步的剧情拍点映射到最近的 cues_story 位置，给每条抽样字幕附上事件摘要
        beat_hints: dict[int, str] = {}
        if ordered_beats and ep_index:
            for beat in ordered_beats:
                ep = int(beat.get("episode") or 0)
                what = re.sub(r"\s+", "", str(beat.get("what") or beat.get("title") or ""))[:24]
                if not ep or not what:
                    continue
                _p, loc, _src, real_ep = resolve_beat_frame(beat, ep, ep_index, raw_cues or [])
                best_idx, best_dist = -1, 1e9
                for idx, (c_ep, c_loc, _c_txt) in enumerate(cues_story):
                    if int(c_ep) != int(real_ep):
                        continue
                    dist = abs(float(c_loc) - float(loc))
                    if dist < best_dist:
                        best_dist = dist
                        best_idx = idx
                if best_idx >= 0 and best_dist <= 15.0:
                    beat_hints.setdefault(best_idx, what)

        stride = max(1, len(cues_story) // 260)          # 目录最多 ~260 行
        catalog = []
        index_map = []
        for position in range(0, len(cues_story), stride):
            episode, local, text = cues_story[position]
            compact = re.sub(r"[^\u4e00-\u9fa5A-Za-z0-9]", "", str(text or ""))[:22]
            hint = ""
            for probe_pos in range(position, min(len(cues_story), position + stride)):
                if probe_pos in beat_hints:
                    hint = beat_hints[probe_pos]
                    break
            if not compact and not hint:
                continue
            label = f"[{len(catalog)}] 第{episode}集 {float(local):.0f}s"
            if hint:
                label += f" [{hint}]"
            if compact:
                label += f" {compact}"
            catalog.append(label)
            index_map.append(position)
        if not catalog:
            return []
        blocks = []
        for number, text in enumerate(group_texts, start=1):
            clean = re.sub(r"[^\u4e00-\u9fa5A-Za-z0-9。！？、，]", "", str(text or ""))[:160]
            blocks.append(f"段{number}：{clean}")
        prompt = (
            "下面是短剧解说文案的若干段落（按播放顺序）和原片时间线清单（编号 + 集号 + 秒数 + [事件] + 台词）。\n"
            "请为**每一段**选出：这段解说在讲原片里的哪一处（画面就是那一秒附近）。\n"
            "要求：\n"
            "1. 只能选清单里有的编号；顺序必须严格递增（后面段落不能选比前面更早的位置）；\n"
            "2. 优先选[事件]或台词与段落里的**物件、动作、人物、数字**对得上的那条；\n"
            "3. 尽量覆盖整部剧的推进节奏，不要把多段全挤在前两集；\n"
            "4. 实在对不上就给 null，不要硬凑。\n\n"
            "## 原片时间线清单\n" + "\n".join(catalog) + "\n\n## 解说段落\n" + "\n".join(blocks) +
            "\n\n只输出 JSON：{\"pairs\": [{\"seg\": 1, \"cue\": 12}, {\"seg\": 2, \"cue\": null}]}"
        )
        data = llm_json(prompt, system="你是短剧剪辑师，负责把解说对回原片具体镜头时间。只输出 JSON。",
                        temperature=0.1, timeout=180)
        pairs = data.get("pairs") if isinstance(data, dict) else None
        if not isinstance(pairs, list):
            return []
        result: list = [None] * len(group_texts)
        last_pos = -1
        for item in sorted(
            (p for p in pairs if isinstance(p, dict) and isinstance(p.get("seg"), int)),
            key=lambda p: p["seg"],
        ):
            seg = item["seg"]
            cue = item.get("cue")
            if not isinstance(cue, int):
                continue
            if 1 <= seg <= len(group_texts) and 0 <= cue < len(index_map):
                pos = index_map[cue]
                if pos < last_pos:
                    continue
                last_pos = pos
                result[seg - 1] = pos
        return result
    except Exception as error:  # noqa: BLE001
        try:
            Path(os.environ.get("TEMP", "."), "group_align_error.txt").write_text(
                "%s: %s" % (type(error).__name__, error), encoding="utf-8")
        except Exception:  # noqa: BLE001
            pass
        return []


def find_group_cue_anchor(chunk: list, valid_episodes: set[int]) -> dict | None:
    """组内至少两句独立字幕命中同一集时，构成强内容锚点。

    单条通用台词可能误命中，多条同集证据可阻止整段词袋把它们覆盖到无关剧情。
    """
    by_episode: dict[int, list] = {}
    for row in chunk:
        try:
            episode = int(row.get("episode") or 0)
        except (TypeError, ValueError):
            continue
        if (episode in valid_episodes and str(row.get("frameFrom") or "") == "cue"
                and str(row.get("cueText") or "").strip()):
            by_episode.setdefault(episode, []).append(row)
    candidates = [items for items in by_episode.values() if len(items) >= 2]
    if not candidates:
        return None
    anchors = max(candidates, key=lambda items: (len(items), -min(int(row.get("no") or 0) for row in items)))
    first = min(anchors, key=lambda row: float(row.get("t") or 0.0))
    return {
        "episode": int(first["episode"]),
        "local": max(0.0, float(first.get("t") or 0.0) - 0.5),
        "rows": [int(row.get("no") or 0) for row in anchors],
        "cueText": str(first.get("cueText") or ""),
    }


def group_rows(rows: list, cues_story: list, target_groups: int = 10,
               ep_index_holder: dict = None, llm_hits: list = None) -> list:
    """把逐句画面分成 8–14 段，优先保留组内一致字幕证据。

    人工覆盖仍由后续 `_apply_group_overrides` 决定；没有人工/模型/强字幕锚点时，
    才使用有界词袋检索和剧情比例兜底，避免进度游标把错误一路传播到后续段。
    """
    if not rows:
        return []
    n = len(rows)
    target = int(target_groups or 10)
    target = max(6, min(14, target))
    count = max(4, min(target, n))

    # 集号 → 时长（按集号排序累加，得到剧情时间轴）
    durations: dict[int, float] = {}
    entries: dict[int, dict] = {}
    for key, entry in (ep_index_holder or {}).items():
        if not isinstance(key, int):
            continue
        duration = float(entry.get("duration") or 0.0)
        if duration <= 0:
            continue
        durations[int(key)] = duration
        entries[int(key)] = entry
    order = sorted(durations)
    if not order:
        return []
    story_offset: dict[int, float] = {}
    cursor = 0.0
    for episode in order:
        story_offset[episode] = cursor
        cursor += durations[episode]
    total_story = cursor or 1.0

    # 句子均分成 K 段
    step = max(1, n // count)
    spans = [(i, min(n, i + step)) for i in range(0, n, step)]
    if len(spans) > count:
        spans = spans[: count - 1] + [(spans[count - 1][0], n)]

    out = []
    cursor_episode, cursor_local = 0, -1.0
    cursor_story_end = 0.0
    cue_weights = build_cue_weights([(item[1], item[2]) for item in (cues_story or [])])
    for index, (begin_row, end_row) in enumerate(spans):
        chunk = rows[begin_row:end_row]
        if not chunk:
            continue
        group_text = "".join(str(row.get("text") or "") for row in chunk)
        chars = sum(int(row.get("chars") or 0) for row in chunk)
        narration = chars / 4.5

        # 这一段在整条剧情时间轴上的中点（只作先验，不作答案）
        midpoint = ((index + 0.5) / len(spans)) * total_story
        episode = order[-1]
        for candidate in order:
            if story_offset[candidate] <= midpoint < story_offset[candidate] + durations[candidate]:
                episode = candidate
                break
        local = max(0.0, midpoint - story_offset[episode])
        match_source = "progress"
        anchor = None

        # ── 内容定段：用整段文案（40–80 字）去比字幕，比逐句准得多 ──────────
        # 比例只负责"别跑太远"，真正落点由字面决定：
        # 「掏出手机翻群里的回复」就该落在有这句话的那一秒，而不是按比例算出来的位置。
        step_story = total_story / max(1, len(spans))
        window_low = cursor_story_end
        window_high = cursor_story_end + step_story * 2.2

        # ① 模型对齐优先：段级语义命中，直接用它给的位置
        if llm_hits and index < len(llm_hits) and llm_hits[index] is not None:
            cue_index = int(llm_hits[index])
            if 0 <= cue_index < len(cues_story):
                hit_episode, hit_local, _hit_text = cues_story[cue_index]
                episode = int(hit_episode)
                local = max(0.0, float(hit_local) - 0.5)
                match_source = "llm"
                cursor_episode, cursor_local = episode, local

        def story_pos_of(ep: int, local_s: float) -> float:
            return story_offset.get(ep, 0.0) + float(local_s)

        use_llm = bool(llm_hits and index < len(llm_hits) and llm_hits[index] is not None)
        if not use_llm:
            anchor = find_group_cue_anchor(chunk, set(order))
            if anchor:
                episode = int(anchor["episode"])
                local = float(anchor["local"])
                match_source = "cue-anchor"
                cursor_episode, cursor_local = episode, local
        if cues_story and group_text and not use_llm and not anchor:
            best: tuple[float, int, float] | None = None      # (score, ep, local)
            for cue_episode, cue_local, cue_text in cues_story:
                position = story_pos_of(int(cue_episode), float(cue_local))
                # **有界推进**：只能落在"上一段结束之后、且不超过两个段跨度"的窗口里。
                # 不设上界时，字面分会把段落甩到片子末尾，剧情直接断（实测 ep18→ep10）。
                if position < window_low - 0.5 or position > window_high:
                    continue
                score = score_sentence(group_text, cue_text, cue_weights)
                if score <= 0:
                    continue
                drift = abs(position - midpoint) / max(30.0, step_story)
                score -= 0.6 * drift
                if best is None or score > best[0]:
                    best = (score, int(cue_episode), float(cue_local))
            if best and best[0] >= 2.5:
                episode, local = best[1], max(0.0, min(best[2], window_low if best[2] < window_low else best[2]))
                match_source = "wordbag"
                cursor_episode, cursor_local = episode, local

        if index == 0 and not use_llm and not anchor:
            local = min(local, 0.3) if episode == order[0] else local   # 无内容锚点的首段尽量从片头

        # 严格单调向前：防止 cue-anchor / midpoint 回跳到前面段落之前的集数或秒数
        if (int(episode), float(local)) < (cursor_episode, cursor_local):
            episode = cursor_episode or order[0]
            local = max(0.0, cursor_local + 0.5)

        limit = max(0.0, durations.get(episode, 0.0) - 0.4)
        # 一段窗口最多 12 秒：20–30 秒线性铺画面容易从夜间装车跨到天亮/另一场戏。
        span = max(6.0, min(12.0, round(narration * 1.02, 1)))
        if limit:
            if anchor:
                # 内容锚点靠近片尾时缩短窗口，不把起点挪到另一场戏。
                local = min(local, limit)
                span = min(span, max(1.0, limit - local))
            else:
                if local + span > limit:
                    local = max(0.0, limit - span)
                span = min(span, max(4.0, limit - local))
        entry = entries.get(episode) or {}

        cursor_episode = int(episode)
        cursor_local = round(float(local), 2)
        cursor_story_end = max(cursor_story_end, story_pos_of(int(episode), float(local)) + float(span))

        out.append({
            "no": index + 1,
            "episode": int(episode),
            "epName": entry.get("name") or "",
            "path": entry.get("path") or "",
            "start": round(local, 2),
            "duration": round(span, 1),
            "chars": chars,
            "seconds": round(narration, 1),
            "lines": len(chunk),
            "from": chunk[0].get("no"),
            "to": chunk[-1].get("no"),
            "text": "".join(str(row.get("text") or "") for row in chunk),
            "cueText": str((anchor or {}).get("cueText") or chunk[0].get("cueText") or ""),
            "matchSource": match_source,
            "anchorRows": (anchor or {}).get("rows") or [],
            "rows": [row.get("no") for row in chunk],
        })
    return out




def _segment_llm_hits(rows: list, cues_story: list, out: Path, run_id: str, target: int,
                      ordered_beats: list = None, ep_index: dict = None,
                      raw_cues: list = None) -> list:
    """按段的粒度跑一次模型语义对齐（默认开启，可用 DSH_AI_VIDEO_SEG_ALIGN=0 关闭）。"""
    if os.environ.get("DSH_AI_VIDEO_SEG_ALIGN") == "0":
        return []
    if not rows or not cues_story:
        return []
    n = len(rows)
    count = max(6, min(14, int(target or 10)))
    count = max(4, min(count, n))
    step = max(1, n // count)
    spans = [(i, min(n, i + step)) for i in range(0, n, step)]
    if len(spans) > count:
        spans = spans[: count - 1] + [(spans[count - 1][0], n)]
    texts = ["".join(str(row.get("text") or "") for row in rows[a:b]) for a, b in spans]
    fingerprint = "v2|%s|%d|%d" % (run_id, len(texts), sum(len(text) for text in texts))

    cache_path = out / "group_align.json"
    try:
        if cache_path.is_file():
            cached = json.loads(cache_path.read_text(encoding="utf-8"))
            if str(cached.get("key") or "") == fingerprint and isinstance(cached.get("hits"), list):
                return cached["hits"]
    except Exception:  # noqa: BLE001
        pass

    hits = llm_align_groups(texts, cues_story, ordered_beats=ordered_beats,
                            ep_index=ep_index, raw_cues=raw_cues)
    if hits:
        try:
            cache_path.write_text(json.dumps({"key": fingerprint, "hits": hits}, ensure_ascii=False),
                                  encoding="utf-8")
        except Exception:  # noqa: BLE001
            pass
    return hits



def _load_group_overrides(out: Path, incoming) -> dict:
    """读段微调（用户手动换集/挪秒）。incoming 有就先合并再落盘，下次直接生效。"""
    path = out / "group_overrides.json"
    data: dict = {}
    try:
        if path.is_file():
            raw = json.loads(path.read_text(encoding="utf-8-sig"))
            if isinstance(raw, dict):
                data = {int(k): v for k, v in raw.items() if str(k).isdigit()}
    except Exception:  # noqa: BLE001
        data = {}
    if isinstance(incoming, dict) and incoming:
        for key, value in incoming.items():
            try:
                number = int(key)
            except (TypeError, ValueError):
                continue
            if isinstance(value, dict):
                data[number] = {
                    "episode": int(value.get("episode") or 0),
                    "start": round(float(value.get("start") or 0.0), 2),
                }
        try:
            path.write_text(json.dumps({str(k): v for k, v in data.items()}, ensure_ascii=False, indent=1),
                            encoding="utf-8")
        except Exception:  # noqa: BLE001
            pass
    return data


def _apply_group_overrides(groups: list, overrides: dict, ep_index: dict) -> list:
    """把用户手动定的段位置套上去（集号 + 集内起点）。"""
    if not overrides:
        return groups
    for group in groups:
        fix = overrides.get(int(group.get("no") or 0))
        if not isinstance(fix, dict):
            continue
        episode = int(fix.get("episode") or group.get("episode") or 0)
        start = float(fix.get("start") or 0.0)
        entry = pick_episode_entry(ep_index or {}, episode) or {}
        limit = max(0.0, float(entry.get("duration") or 0.0) - 0.4)
        # 人工选点是一个视觉锚点，不应按二三十秒解说时长顺推到另一场戏。
        narration = float(group.get("seconds") or 0.0) or int(group.get("chars") or 0) / 4.5
        # 固定在选点附近 4–6 秒，runner 再按各句解说分别取镜。
        span = max(4.0, min(6.0, round(narration * 1.02, 1)))
        if limit:
            start = min(max(0.0, start), max(0.0, limit - min(span, limit)))
            span = min(span, max(1.0, limit - start))
        group["episode"] = episode
        group["start"] = round(start, 2)
        group["duration"] = round(span, 1)
        group["epName"] = entry.get("name") or group.get("epName")
        group["path"] = entry.get("path") or group.get("path")
        group["fixed"] = True
    return groups


def llm_align_sentences(sentences: list, cues_story: list, out: Path, run_id: str,
                        ordered_beats: list = None, ep_index: dict = None,
                        raw_cues: list = None, model: str = "") -> list:
    """逐句大模型语义对齐：把每一句解说直接对回原片具体台词/拍点（不再按段线性插值）。

    借鉴 VLog 时间线文本对齐思路：把原片按时间正序压成「编号 + 集号 + 秒数 + [事件] + 台词」清单，
    让模型为每一句解说选出最匹配的清单编号，保证每一句都落在真实的画面时刻。
    """
    if not sentences or not cues_story:
        return []
    if os.environ.get("DSH_AI_VIDEO_SEG_ALIGN") == "0":
        return []
    fingerprint = "sent_v1|%s|%d|%d|%d" % (
        run_id, len(sentences), sum(len(s) for s in sentences), len(cues_story)
    )
    cache_path = out / "sentence_align.json"
    try:
        if cache_path.is_file():
            cached = json.loads(cache_path.read_text(encoding="utf-8"))
            if str(cached.get("key") or "") == fingerprint and isinstance(cached.get("hits"), list):
                if len(cached["hits"]) == len(sentences):
                    return cached["hits"]
    except Exception:  # noqa: BLE001
        pass

    try:
        beat_hints: dict[int, str] = {}
        if ordered_beats and ep_index:
            for beat in ordered_beats:
                ep = int(beat.get("episode") or 0)
                what = re.sub(r"\s+", "", str(beat.get("what") or beat.get("title") or ""))[:24]
                if not ep or not what:
                    continue
                _p, loc, _src, real_ep = resolve_beat_frame(beat, ep, ep_index, raw_cues or [])
                best_idx, best_dist = -1, 1e9
                for idx, (c_ep, c_loc, _c_txt) in enumerate(cues_story):
                    if int(c_ep) != int(real_ep):
                        continue
                    dist = abs(float(c_loc) - float(loc))
                    if dist < best_dist:
                        best_dist = dist
                        best_idx = idx
                if best_idx >= 0 and best_dist <= 15.0:
                    beat_hints.setdefault(best_idx, what)

        stride = max(1, len(cues_story) // 320)
        catalog = []
        index_map = []
        for position in range(0, len(cues_story), stride):
            episode, local, text = cues_story[position]
            compact = re.sub(r"[^\u4e00-\u9fa5A-Za-z0-9]", "", str(text or ""))[:26]
            hint = ""
            for probe_pos in range(position, min(len(cues_story), position + stride)):
                if probe_pos in beat_hints:
                    hint = beat_hints[probe_pos]
                    break
            if not compact and not hint:
                continue
            label = f"[{len(catalog)}] 第{episode}集 {float(local):.1f}s"
            if hint:
                label += f" [{hint}]"
            if compact:
                label += f" {compact}"
            catalog.append(label)
            index_map.append(position)
        if not catalog:
            return []

        sent_lines = []
        for number, text in enumerate(sentences, start=1):
            clean = re.sub(r"[^\u4e00-\u9fa5A-Za-z0-9。！？、，]", "", str(text or ""))[:80]
            sent_lines.append(f"句{number}：{clean}")

        prompt = (
            "下面是短剧解说文案的每一句（按播放顺序）和原片完整时间线清单（编号 + 集号 + 秒数 + [事件] + 台词）。\n"
            "请为**每一句**选出：这句解说在讲原片里的哪一处画面（对应的清单编号）。\n"
            "严格要求：\n"
            "1. 只能选清单里有的编号；总体顺序必须随剧情推进（不可大跨度倒退）；\n"
            "2. **必须看句子的具体动作、物件、人名、数字**（如“拉手刹”必须对到“拉手刹”那句，“八公里避险车道”必须对到“避险车道”那句，“浩哥直播/白色SUV”必须对到浩哥出场），绝不能把后面情节提前塞到前面，也不能把前面台词硬推到后面；\n"
            "3. 最后几句不要全挤在最后一集最后 1 秒，要留出各自对应的镜头位置；\n"
            "4. 只输出 JSON：{\"pairs\": [{\"s\": 1, \"cue\": 3}, {\"s\": 2, \"cue\": 5}]}\n\n"
            "## 原片时间线清单\n" + "\n".join(catalog) + "\n\n## 解说句子\n" + "\n".join(sent_lines)
        )
        data = llm_json(prompt, system="你是专业短剧剪辑师，负责逐句精确把解说对回原片具体台词/画面时间点。只输出 JSON。",
                        temperature=0.1, model=model, timeout=240)
        pairs = data.get("pairs") if isinstance(data, dict) else None
        if not isinstance(pairs, list):
            return []
        result: list = [None] * len(sentences)
        for item in pairs:
            if not isinstance(item, dict):
                continue
            s_idx = item.get("s")
            c_idx = item.get("cue")
            if isinstance(s_idx, int) and isinstance(c_idx, int):
                if 1 <= s_idx <= len(sentences) and 0 <= c_idx < len(index_map):
                    result[s_idx - 1] = index_map[c_idx]
        if any(x is not None for x in result):
            try:
                cache_path.write_text(json.dumps({"key": fingerprint, "hits": result}, ensure_ascii=False),
                                      encoding="utf-8")
            except Exception:  # noqa: BLE001
                pass
        return result
    except Exception:  # noqa: BLE001
        return []


def _finalize_groups(rows: list, groups: list, ep_index: dict) -> list:
    """把句子落进段窗口；人工段全量应用，自动段保留同集直接字幕证据与大模型逐句精对齐。"""
    by_no = {row.get("no"): row for row in rows}
    for group in groups:
        chunk = [by_no[no] for no in group.get("rows") or [] if no in by_no]
        if not chunk:
            continue
        total_chars = sum(int(row.get("chars") or 0) for row in chunk) or 1
        entry = pick_episode_entry(ep_index or {}, int(group.get("episode") or 0)) or {}
        path = str(entry.get("path") or group.get("path") or "")
        name = str(entry.get("name") or "")
        acc = 0
        for row in chunk:
            fraction = acc / total_chars
            # 人工选段拥有最高优先级；非人工段内，大模型逐句精对齐(llm)与同集直接字幕证据(cue)不被组窗口覆盖。
            is_llm = str(row.get("frameFrom") or "") == "llm"
            preserve_cue = (
                not bool(group.get("fixed"))
                and (
                    is_llm
                    or (
                        str(row.get("frameFrom") or "") == "cue"
                        and int(row.get("episode") or 0) == int(group.get("episode") or 0)
                        and bool(str(row.get("cueText") or "").strip())
                    )
                )
            )
            if not preserve_cue:
                row["episode"] = int(group.get("episode") or 0)
                row["path"] = path
                row["epName"] = name
                row["t"] = round(float(group.get("start") or 0.0) + fraction * float(group.get("duration") or 0.0), 2)
                row["frameFrom"] = "group"
            acc += int(row.get("chars") or 0)
    # 逐句最终单调校正：保证整片按 (episode, t) 严格前进且不与上一句画面大面积重叠，
    # 若当前集剩余时长放不下本句（否则渲染时会被回拉重播同一段），自动顺延到下一集。
    all_eps = sorted(k for k in (ep_index or {}) if isinstance(k, int))
    max_ep = all_eps[-1] if all_eps else 0
    prev_ep, prev_t, prev_dur = 0, -1.0, 0.0
    total_rows = len(rows)
    for idx, row in enumerate(rows):
        ep = int(row.get("episode") or 0)
        t = float(row.get("t") or 0.0)
        dur = max(1.8, float(row.get("seconds") or 3.5))
        if row.get("frameFrom") in ("cue", "llm"):
            # This timestamp was deliberately preserved above. It also becomes
            # the reference for positioning the next unanchored sentence.
            prev_ep, prev_t, prev_dur = ep, t, dur
            continue
        entry = pick_episode_entry(ep_index or {}, ep) or {}
        limit = max(0.0, float(entry.get("duration") or 0.0) - 0.5)
        remain = max(0, total_rows - 1 - idx)
        if max_ep and ep == max_ep and limit > 8.0 and remain > 0:
            reserve_cap = max(0.0, limit - remain * 2.2)
            if t > reserve_cap and reserve_cap > prev_t:
                t = round(reserve_cap, 2)
                row["t"] = t
        min_next_t = prev_t + max(1.8, prev_dur * 0.75)
        too_close = (ep < prev_ep) or (ep == prev_ep and t < min_next_t)
        tail_overflow = bool(limit and ep == prev_ep and t + dur > limit + 0.5 and t > prev_t)
        if too_close or tail_overflow:
            use_ep = max(ep, prev_ep)
            entry_use = pick_episode_entry(ep_index or {}, use_ep) or {}
            limit_use = max(0.0, float(entry_use.get("duration") or 0.0) - 0.5)
            new_t = round((min_next_t if use_ep == prev_ep else 0.5), 2)
            if limit_use and new_t + min(dur, 3.0) > limit_use:
                next_eps = [k for k in all_eps if k > use_ep]
                if next_eps:
                    use_ep = next_eps[0]
                    entry_use = pick_episode_entry(ep_index or {}, use_ep) or {}
                    new_t = 0.5
                else:
                    new_t = round(max(0.0, limit_use - min(dur, 2.5)), 2)
            row["episode"] = use_ep
            row["t"] = new_t
            if entry_use.get("path"):
                row["path"] = str(entry_use.get("path"))
                row["epName"] = str(entry_use.get("name") or "")
            row["frameFrom"] = "group"
        prev_ep = int(row.get("episode") or 0)
        prev_t = float(row.get("t") or 0.0)
        prev_dur = dur
    return groups


def action_copy_map(spec: dict) -> dict:
    """第 6 步文案 → 逐句画面（「文案 ↔ 画面」确认清单）。

    三步：
      1. 文案按句切好（带 @bXX 的原文切，保证 beat 绑定不丢）；
      2. 每句在**剧情顺序**的字幕里定位（比例定位 + 局部字面择优）；
      3. 按剧情顺序（集号, 集内秒）做单调校正，同拍多句 1.2 秒错开。
    只读，不写任何文件。
    """
    run_id = spec.get("runId") or ""
    load_state(run_id)
    out = run_dir(run_id)
    manifest = out / "06-copy.json"
    if not manifest.is_file():
        raise RuntimeError("先跑第 6 步「生成解说文案」")
    variants = json.loads(manifest.read_text(encoding="utf-8"))
    if not variants:
        raise RuntimeError("没有可用的文案版本")
    want = str(spec.get("style") or "").strip()
    chosen = next((item for item in variants if item.get("style") == want), variants[0])

    body_raw = str(chosen.get("text") or "")
    import timeline  # noqa: PLC0415
    lines = timeline.split_lines(body_raw)
    beat_seq = chosen.get("beatSeq") or []
    for index, line in enumerate(lines):
        if index < len(beat_seq) and beat_seq[index]:
            line["beat"] = beat_seq[index]

    story_path = out / "03-assets.json"
    if not story_path.is_file():
        story_path = out / "05b-story.json"
    story = json.loads(story_path.read_text(encoding="utf-8")) if story_path.is_file() else {"beats": []}
    beats = {str(beat.get("id") or ""): beat for beat in (story.get("beats") or [])}

    state = load_state(run_id)
    materials = [str(item) for item in (state.get("materials") or []) if item]
    if not materials and state.get("video"):
        materials = [str(state["video"])]
    ep_index = build_episode_index(state, materials)
    spans = build_episode_spans(ep_index)
    cues = load_transcript_cues(out)
    rate = float(state.get("rate") or 4.06)
    drama = (story or {}).get("drama") or {}

    # 素材里可能混着「原声混剪」：它们的字幕落在剧集时长之外，必须先剔掉
    drama_end = max((offset + duration for _n, offset, duration, _e in spans), default=0.0)
    cue_source = cues
    if drama_end > 0:
        filtered = [cue for cue in cues if float(cue[0]) < drama_end]
        if len(filtered) >= 20:
            cue_source = filtered

    # 关键：合并字幕的时间轴是按文件名拼的（1,10,11,…,2,20,21,3…），
    # 必须换成剧情顺序（按集号），否则"时间单调"等于强迫画面乱跳。
    story_cues = build_story_cues(cue_source, spans)

    sentences = [strip_beat_tags(line.get("text") or "") for line in lines]
    nonempty = [item for item in sentences if item]
    hits = match_sentences_to_cues(nonempty, story_cues)
    hit_iter = iter(hits)

    ordered = sorted(beats.values(), key=lambda beat: _beat_order_key(beat, ep_index, cues))
    assigned = assign_beats(lines, ordered)

    copy_model = str(spec.get("copyModel") or state.get("copyModel") or "").strip()
    llm_sent_hits = llm_align_sentences(
        nonempty, story_cues, out, run_id,
        ordered_beats=ordered, ep_index=ep_index, raw_cues=cues, model=copy_model,
    )
    llm_sent_iter = iter(llm_sent_hits) if llm_sent_hits else None

    overrides = _load_group_overrides(out, spec.get("overrides"))
    rows, missing = [], 0
    prev_beat_id = None
    repeat = 0
    last_ep, last_local = 0, -1.0

    for number, line in enumerate(lines, start=1):
        text = strip_beat_tags(line.get("text") or "")
        if not text:
            continue
        beat = (assigned[number - 1] if number - 1 < len(assigned) else None) \
            or beats.get(str(line.get("beat") or "")) or {}
        hit = next(hit_iter, None)
        llm_cue_idx = next(llm_sent_iter, None) if llm_sent_iter is not None else None
        cue_text = ""

        if isinstance(llm_cue_idx, int) and 0 <= llm_cue_idx < len(story_cues):
            ep_of_cue, local_of_cue, cue_label = story_cues[llm_cue_idx]
            entry = pick_episode_entry(ep_index, int(ep_of_cue)) or {}
            if entry.get("path"):
                path = str(entry.get("path") or "")
                local = max(0.0, float(local_of_cue) - 0.3)
                real_episode = int(ep_of_cue)
                origin = "llm"
                cue_text = str(cue_label or "")
            else:
                path, local, origin, real_episode = resolve_beat_frame(
                    beat, int(beat.get("episode") or 0), ep_index, cues)
        elif hit:
            ep_of_cue, local_of_cue, cue_label, cue_kind = hit
            entry = pick_episode_entry(ep_index, int(ep_of_cue)) or {}
            if entry.get("path"):
                path = str(entry.get("path") or "")
                local = float(local_of_cue)
                real_episode = int(ep_of_cue)
                origin = "cue" if cue_kind == "cue" else "near"
                cue_text = str(cue_label or "") if cue_kind == "cue" else ""
            else:
                path, local, origin, real_episode = resolve_beat_frame(
                    beat, int(beat.get("episode") or 0), ep_index, cues)
        else:
            path, local, origin, real_episode = resolve_beat_frame(
                beat, int(beat.get("episode") or 0), ep_index, cues)

        # 同一拍挂了几句 → 1.2 秒错开，避免整段共用一个画面
        beat_id = str(beat.get("id") or "")
        if beat_id and beat_id == prev_beat_id:
            repeat += 1
        else:
            repeat = 0
            prev_beat_id = beat_id
        if repeat:
            local = float(local) + min(repeat * 1.2, 8.0)

        # 剧情顺序单调：只按（集号, 集内秒）比较，绝不按全局秒
        entry_now = pick_episode_entry(ep_index, int(real_episode or 0)) or {}
        limit_now = max(0.0, float(entry_now.get("duration") or 0.0) - 0.3)
        if limit_now:
            local = min(float(local), limit_now)
        if (int(real_episode), float(local)) < (last_ep, last_local):
            if limit_now and last_local + 0.4 <= limit_now:
                real_episode, local = last_ep, round(last_local + 0.4, 2)
                entry_use = pick_episode_entry(ep_index, int(real_episode)) or {}
                path = str(entry_use.get("path") or path)
            else:
                next_ep = last_ep + 1
                entry_next = pick_episode_entry(ep_index, next_ep) or {}
                while not entry_next.get("path") and next_ep < last_ep + 40:
                    next_ep += 1
                    entry_next = pick_episode_entry(ep_index, next_ep) or {}
                if entry_next.get("path"):
                    real_episode, local = next_ep, 0.4
                    path = str(entry_next.get("path") or path)
                    origin = "near"
                    cue_text = ""
        last_ep, last_local = int(real_episode), round(float(local), 2)

        if not path:
            missing += 1
        rows.append({
            "no": number,
            "text": text,
            "chars": len(re.sub(r"\s+", "", text)),
            "seconds": round(len(re.sub(r"\s+", "", text)) / rate, 2),
            "beat": str(beat.get("id") or line.get("beat") or ""),
            "beatWanted": str(line.get("beat") or ""),
            "beatTitle": str(beat.get("title") or beat.get("what") or ""),
            "kind": str(beat.get("type") or beat.get("kind") or ""),
            "importance": int(beat.get("importance") or 0),
            "episode": int(real_episode or 0),
            "episodeWanted": int(beat.get("episode") or 0),
            "epName": Path(path).name if path else "",
            "cueText": cue_text,
            "t": round(float(local), 2),
            "path": path,
            "frameFrom": origin,       # cue=字幕命中 / near=按剧情位置补 / line,beat=拍级兜底
            "isHook": str(beat.get("id") or "") == str(drama.get("hook_beat") or ""),
            "isCliff": str(beat.get("id") or "") == str(drama.get("cliff_beat") or ""),
        })

    return {
        "ok": True,
        "runId": run_id,
        "style": chosen.get("style") or "",
        "styles": [item.get("style") for item in variants if item.get("style")],
        "lines": len(rows),
        "chars": sum(row["chars"] for row in rows),
        "seconds": round(sum(row["seconds"] for row in rows), 1),
        "episodes": len([key for key in ep_index if isinstance(key, int)]),
        "missingFrame": missing,
        "rows": rows,
        # 逐句只是定位依据；真正剪辑按「段」走：几句连贯解说 → 一段连贯原片
        "groups": _finalize_groups(rows, _apply_group_overrides(group_rows(
            rows, story_cues, target_groups=int(spec.get("groups") or 10),
            ep_index_holder=ep_index,
            llm_hits=_segment_llm_hits(rows, story_cues, out, run_id,
                                       int(spec.get("groups") or 10),
                                       ordered_beats=ordered,
                                       ep_index=ep_index,
                                       raw_cues=cues)), overrides, ep_index), ep_index),
    }


def action_run_all(spec: dict) -> dict:
    """连续运行：按 1→6 顺序把没完成的节点依次跑完，最后自动落成 script_review.json。"""
    run_id = spec.get("runId") or ""
    force = bool(spec.get("force"))
    stop_on_error = bool(spec.get("stopOnError", True))
    done, skipped, failed = [], [], []

    for stage_key in STAGE_KEYS:
        state = load_state(run_id)
        _reap_stale(state)
        state = load_state(run_id)
        record = state.get("stages", {}).get(stage_key) or {}
        if record.get("status") == "done" and not force:
            skipped.append(stage_key)
            continue
        try:
            result = action_stage({"runId": run_id, "stage": stage_key, **spec})
            if result.get("ok"):
                done.append(stage_key)
            else:
                failed.append({"stage": stage_key, "error": result.get("error")})
                if stop_on_error:
                    break
        except Exception as error:  # noqa: BLE001
            failed.append({"stage": stage_key, "error": f"{type(error).__name__}: {error}"})
            if stop_on_error:
                break

    applied = None
    if not failed and "copy" in done and spec.get("autoApply", True):
        try:
            applied = action_apply({"runId": run_id, "style": spec.get("style") or "",
                                    "projectDir": spec.get("projectDir") or ""})
        except Exception as error:  # noqa: BLE001
            failed.append({"stage": "apply", "error": f"{type(error).__name__}: {error}"})

    return {"ok": not failed, "runId": run_id, "done": done, "skipped": skipped,
            "failed": failed, "applied": applied, "state": public_state(load_state(run_id))}


def action_state(spec: dict) -> dict:
    state = load_state(spec.get("runId") or "")
    _reap_stale(state)
    state = load_state(spec.get("runId") or "")
    return {"ok": True, "state": public_state(state), "reviewRoot": str(review_root())}


def action_list(spec: dict) -> dict:
    rows = []
    state_files = []
    for root in _all_roots():
        if root.is_dir():
            state_files.extend(root.glob("*/state.json"))
    for path in sorted(state_files, key=lambda p: p.stat().st_mtime, reverse=True):
        try:
            state = json.loads(path.read_text(encoding="utf-8"))
            # 列表也要收尸：进程早就没了还挂 running 的，直接判 failed，
            # 否则界面会把这一步永远显示成「运行中」。
            if _reap_stale(state):
                state = json.loads(path.read_text(encoding="utf-8"))
        except Exception:  # noqa: BLE001
            continue
        public = public_state(state)
        rows.append({"runId": public["runId"], "projectId": public.get("projectId", ""),
                     "name": public.get("name"), "video": public.get("video"),
                     "createdAt": public.get("createdAt"), **public["counts"]})
    return {"ok": True, "runs": rows[:50], "stages": STAGES,
            "reviewRoot": str(review_root())}


ACTIONS = {"start": action_start, "stage": action_stage, "verdict": action_verdict,
           "reset": action_reset, "state": action_state, "list": action_list,
           "apply": action_apply, "plan": action_plan, "run-all": action_run_all,
           "copy-map": action_copy_map}


def main() -> int:
    if len(sys.argv) < 2:
        print(json.dumps({"ok": False, "error": "用法: review_flow.py <action> --json spec.json"}))
        return 1
    action = sys.argv[1].strip().lower()
    spec = {}
    if "--json" in sys.argv:
        spec = json.loads(Path(sys.argv[sys.argv.index("--json") + 1]).read_text(encoding="utf-8"))
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    try:
        result = ACTIONS[action](spec)
    except Exception as error:  # noqa: BLE001
        traceback.print_exc()
        result = {"ok": False, "error": f"{type(error).__name__}: {error}",
                  "runId": spec.get("runId"), "stage": spec.get("stage")}
    print(json.dumps(result, ensure_ascii=False))
    return 0 if result.get("ok") else 1


if __name__ == "__main__":
    raise SystemExit(main())
