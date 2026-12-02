"""Shared scene observations, whole-story synthesis and sentence-level source selection."""
import base64
import hashlib
import json
import math
import os
import re
import tempfile
from pathlib import Path


WRITING_RULE = ("先根据全片梗概构思完整的解说，再写可直接朗读的短句。每句只讲一个能由具体场景支持的事实。"
                "写明关键动作和结局揭示的原因。直接观察不到的身份、心理或动机只按对白归因。"
                "事实有限时可以缩短，禁止为凑字数编造情节、泛泛设问或添加互动口号。")


def digest(value):
    raw = json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()


def save(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False, mode="w", encoding="utf-8") as f:
        temp = Path(f.name)
        try:
            json.dump(value, f, ensure_ascii=False, indent=1)
        except BaseException:
            f.close()
            temp.unlink(missing_ok=True)
            raise
    try:
        os.replace(temp, path)
    finally:
        temp.unlink(missing_ok=True)


def read(path):
    try:
        return json.loads(path.read_text(encoding="utf-8-sig"))
    except (FileNotFoundError, ValueError):
        return None


def sources(paths):
    result = []
    for path in map(Path, paths):
        info = path.stat()
        result.append([str(path.resolve()), info.st_size, info.st_mtime_ns])
    return result


def episode_number(path):
    stem = Path(str(path or "")).stem
    for pattern in (r"^(\d+)$", r"第\s*(\d+)\s*集", r"(?<![a-z])ep?\s*(\d+)(?!\d)", r"^(\d+)[_\-.\s]"):
        match = re.search(pattern, stem, re.IGNORECASE)
        if match:
            return int(match.group(1))
    return None


def source_episodes(paths):
    """Keep numeric episode names, assign remaining slots in import order."""
    numeric = [episode_number(path) for path in paths]
    reserved = set(numeric) - {None}
    seen = set()
    next_free = 1
    for number in numeric:
        if number is None or number in seen:
            while next_free in reserved or next_free in seen:
                next_free += 1
            number = next_free
        seen.add(number)
        yield number


def scene_windows(shots, duration, path, episode, offset):
    # Include short gaps left by scene detection, also bound the sampling interval of long takes.
    starts = sorted({0.0, duration, *(float(s["start"]) for s in shots if 0 < s["start"] < duration)})
    rows = []
    for left, right in zip(starts, starts[1:]):
        pieces = max(1, math.ceil((right - left) / 6))
        for i in range(pieces):
            a = round(left + i * (right - left) / pieces, 3)
            b = round(left + (i + 1) * (right - left) / pieces, 3)
            rows.append({"id": f"e{episode}s{len(rows)+1}", "episode": episode, "path": str(path),
                         "source": Path(path).name, "localStart": a, "localEnd": b,
                         "start": round(offset+a, 3), "end": round(offset+b, 3), "duration": round(b-a, 3)})
    return rows


def frame_content(scene, frame_dir, grab_frame):
    parts = []
    for i, fraction in enumerate((0.12, 0.50, 0.86)):
        start, end = scene["localStart"], scene["localEnd"]
        t = start + (end - start) * fraction
        path = frame_dir / f"{scene['id']}-{i}.jpg"
        if not path.exists() and not grab_frame(scene["path"], t, path):
            raise RuntimeError(f"抽帧失败：{scene['path']} @ {t:.2f}s")
        parts.append({"type": "text", "text": f"{scene['id']} {t:.2f}s"})
        parts.append({"type": "image_url", "image_url": {
            "url": "data:image/jpeg;base64," + base64.b64encode(path.read_bytes()).decode("ascii")}})
    return parts


def compact(scene):
    return {"id": scene["id"], "episode": scene["episode"], "start": scene["localStart"],
            "end": scene["localEnd"], "visual": scene["picture"], "dialogue": scene["dialogue"]}


def batches(items, budget):
    batch, size = [], 0
    for item in items:
        length = len(json.dumps(item, ensure_ascii=False))
        if batch and size + length > budget:
            yield batch
            batch, size = [], 0
        batch.append(item)
        size += length
    if batch:
        yield batch


def observe(shots, cues, out, use_vision, model, grab_frame, vision_json, progress):
    catalogue = []
    for shot in shots:
        row = dict(shot)
        row["dialogue"] = " ".join(c["text"] for c in cues
                                   if c["start"] < row["end"] and c["end"] > row["start"])
        row["picture"] = ""
        catalogue.append(row)
    if not use_vision:
        return catalogue
    cache = out / "scene-cache"
    signature = digest(sources(dict.fromkeys(s["path"] for s in shots)))
    for start in range(0, len(catalogue), 3):
        batch = catalogue[start:start+3]
        key = digest(["observe-v1", signature, model, [compact(s) for s in batch]])
        cache_file = cache / (key + ".json")
        notes = read(cache_file) or {}
        if not all(isinstance(notes.get(s["id"]), str) and notes[s["id"]].strip() for s in batch):
            prompt = ('按镜头 ID 比较各自的三张连续帧，记录谁、物件、可见动作和前后变化。'
                      '静态画面也要描述，无法从图中确定的动机不要猜。返回 {"scenes":[{"id":"…","visual":"…"}]}。')
            parts = [{"type":"text", "text":prompt}]
            for scene in batch:
                parts.extend(frame_content(scene, cache / key, grab_frame))
            answer = vision_json(parts, model)
            notes = {s["id"]: s["visual"] for s in answer.get("scenes", []) if isinstance(s, dict) and s.get("id") and isinstance(s.get("visual"), str)}
            missing = [s["id"] for s in batch if not isinstance(notes.get(s["id"]), str) or not notes[s["id"]].strip()]
            if missing:
                raise ValueError("视觉分析缺少场景：" + ", ".join(missing))
            save(cache_file, notes)
        for scene in batch:
            scene["picture"] = notes[scene["id"]]
        progress(100 * min(start+3, len(shots)) / len(shots), f"已分析 {min(start+3,len(shots))}/{len(shots)} 个场景")
    return catalogue


def synopsis(scenes, chat, model):
    records = [compact(s) for s in sorted(scenes, key=lambda s:(s["episode"], s["localStart"]))]
    if not records:
        raise ValueError("没有可分析的场景")
    prompt = ("阅读以下全部材料，按剧情顺序梳理人物目标、行动、因果、反转和最后揭示的动机。"
              "引用场景 ID，区分观察到的事实和推测，保留无对白动作。输出不超过 900 字的梗概。")
    while True:
        summaries = []
        for group in batches(records, 14000):
            value = chat(prompt + "\n" + json.dumps(group, ensure_ascii=False), model=model, temperature=0.2).strip()
            if not value:
                raise ValueError("剧情分析返回空内容")
            summaries.append(value)
        if len(summaries) == 1:
            return summaries[0]
        if len(summaries) >= len(records):
            raise ValueError("剧情摘要超出上下文，无法完整合并")
        records = summaries


def sentence_map(lines, story, out, model, ask):
    """Search every scene for each line. A match must quote an actual observation or dialogue."""
    catalogue = [compact(s) for s in story["scenes"]]
    key = digest(["match-v4", model, story["sources"], story["plot"], catalogue, lines])
    cache = out / "scene-cache" / (key + ".json")
    cached = read(cache)
    if cached is not None:
        return cached
    by_id = {s["id"]: s for s in story["scenes"]}
    results = []
    for offset in range(0, len(lines), 16):
        subset = lines[offset:offset+16]
        candidates = {i: [] for i in range(1, len(subset)+1)}
        numbered = dict(enumerate(subset, 1))
        for group in batches(catalogue, 18000):
            prompt = ('按解说句逐句检索源场景。只选确实支持该句核心动作或事实的画面或对白；'
                      '描述物体移动、交换、拿取等动作需要 visual 清楚记录变化。静止的结果或事后承认不能给动作句配画。'
                      '转述说法、解释动机可以用 dialogue。每个事实都须有证据。允许倒叙，缺证据就省略。'
                      '输出 {"matches":[{"line":1,"id":"场景ID","kind":"visual或dialogue",'
                      '"quote":"从所选字段复制一段连续的原文，不改标点，不用省略号"}]}。'
                      '\n全片剧情：' + story["plot"] + '\n解说：' + json.dumps(numbered, ensure_ascii=False)
                      + '\n候选场景：' + json.dumps(group, ensure_ascii=False))
            answer = ask(prompt, model=model)
            allowed = {s["id"] for s in group}
            if not isinstance(answer.get("matches"), list):
                raise ValueError("逐句配画未返回 matches 列表")
            for hit in answer["matches"]:
                if not isinstance(hit, dict):
                    continue
                line, sid, kind = hit.get("line"), hit.get("id"), hit.get("kind")
                quote = str(hit.get("quote") or "").strip()
                if line not in candidates or sid not in allowed or kind not in ("visual", "dialogue") or not quote:
                    continue
                source = by_id[sid]["picture" if kind == "visual" else "dialogue"]
                if quote in source:
                    candidates[line].append({"id":sid, "kind":kind, "quote":quote, "context":source})
        # Reject plausible but unsupported interpretations, even when only one scene was proposed.
        proposed = [{"line": i, "narration": numbered[i], "candidates": hits} for i, hits in candidates.items() if hits]
        accepted = {}
        if proposed:
            verdict = ask("核对每句与所引证据。动作句要看得到实际变化，不能用事后对白或静态结果替代。"
                          "解释原因或转述对白可以匹配当时的对白。证据必须支持句子的核心事实，语义相反、"
                          "含编造细节或仅主题相似就拒绝。只返回通过的句号和最合适的场景 ID。"
                          '格式 {"accepted":[{"line":1,"id":"场景ID"}]}。\n' + json.dumps(proposed, ensure_ascii=False),
                          model=model)
            if not isinstance(verdict.get("accepted"), list):
                raise ValueError("证据核对未返回 accepted 列表")
            accepted = {item.get("line"): item.get("id") for item in verdict["accepted"] if isinstance(item, dict)}
        for idx, line in numbered.items():
            options = candidates[idx]
            chosen = next((h for h in options if h["id"] == accepted.get(idx)), None)
            scene = by_id[chosen["id"]] if chosen else {}
            results.append({"no":offset+idx, "text":line, "sceneId":scene.get("id", ""),
                            "path":scene.get("path", ""), "episode":scene.get("episode", 0),
                            "epName":scene.get("source", ""), "t":scene.get("localStart", 0),
                            "end":scene.get("localEnd", 0), "frameFrom":chosen["kind"] if chosen else "unmatched",
                            "cueText":chosen["quote"] if chosen else "", "chars":len(line), "seconds":round(len(line)/4.5, 2)})
    save(cache, results)
    return results


def revise_generated(lines, story, out, model, ask, style="", target=0):
    """Give an AI draft one evidence-based rewrite. User-edited lines never enter here."""
    total = sum(map(len, lines))
    over_budget = target and total > target * 1.35
    rows = sentence_map(lines, story, out, model, ask)
    if not over_budget and all(r["path"] for r in rows):
        return lines
    result = []
    for start in range(0, len(rows), 16):
        group = rows[start:start+16]
        if not over_budget and all(r["path"] for r in group):
            result.extend(r["text"] for r in group)
            continue
        budget = max(1, round((target or total) * sum(len(r["text"]) for r in group) / total))
        prompt = (WRITING_RULE + f" 本段约 {budget} 字，最多 {max(2, round(budget/15))} 句。"
                  "像向朋友讲一个故事，先交代起因，讲清改变局面的行动和后果。"
                  "同一动作的多种画面细节合并成一句。省略片名、字幕位置、镜头解读与无关的逐帧描述。"
                  "根据梗概校正本段解说稿。保留有据的事件和剧情顺序，"
                  "删除无依据的推断与重复句。保留可见反转，在结尾说清已揭示的动机。每句一个事实，"
                  "对白转述须写明是谁说的，身份不明可写‘有人说’。"
                  '只输出 {"lines":["一句可配画的完整解说。"]}。'
                  + "\n风格：" + style + "\n全片梗概：" + story["plot"]
                  + "\n本段：" + json.dumps([{"text": r["text"], "evidence": r["cueText"]} for r in group], ensure_ascii=False))
        revised = ask(prompt, model=model).get("lines")
        if not isinstance(revised, list) or not revised or not all(isinstance(v, str) and v.strip() for v in revised):
            raise ValueError("根据证据修订文案时模型没有返回有效的句子")
        result.extend(v.strip() for v in revised)

    # A rewrite may combine events from different scenes. Repair only those lines,
    # then let the ordinary evidence gate verify the final wording again.
    checked = sentence_map(result, story, out, model, ask)
    missing = [r for r in checked if not r["path"]]
    if not missing:
        return result
    replacements = {}
    for group in batches([{"line": r["no"], "text": r["text"]} for r in missing], 5000):
        prompt = ("这些自动生成的解说句找不到一个能证明整句的场景。按原句号逐项修正："
                  "如果涉及多个时间或地点，把它拆成最多两句，每句只陈述一个场景中可以直接观察的事。"
                  "删掉跨场景比较、字幕格式、评价和推测，保留原意。只修这些句子，"
                  "每项保留至少一个有根据的事实。动作与事后解释分别成句。"
                  '返回 {"repairs":[{"line":1,"sentences":["第一句。","第二句。"]}]}。'
                  + "\n全片梗概：" + story["plot"] + "\n待修句：" + json.dumps(group, ensure_ascii=False))
        edits = ask(prompt, model=model).get("repairs")
        if not isinstance(edits, list):
            raise ValueError("自动稿拆句未返回 repairs 列表")
        allowed = {r["line"] for r in group}
        for item in edits:
            if not isinstance(item, dict) or item.get("line") not in allowed:
                continue
            parts = item.get("sentences")
            if isinstance(parts, list) and 1 <= len(parts) <= 2 and all(isinstance(p, str) and p.strip() for p in parts):
                replacements[item["line"]] = [p.strip() for p in parts]
    return [part for row in checked for part in replacements.get(row["no"], [row["text"]])]


def require_matches(rows):
    if not rows:
        raise ValueError("没有可配画的解说句")
    missing = [str(r["no"]) for r in rows if not r.get("path")]
    if missing:
        raise ValueError("以下解说句缺少原片证据，请改稿或指定镜头：" + "、".join(missing))
