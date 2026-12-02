"""Offline regressions. Pass --live for the two-episode envelope acceptance test via the configured gateway."""
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "pipeline"))
import review_flow as review
import runner
import story_evidence as evidence
import story_graph

FIXTURE = Path(__file__).resolve().parent / "fixtures" / "envelopes"


class StoryTests(unittest.TestCase):
    def test_observations_use_local_frames_but_global_dialogue(self):
        paths = [str(FIXTURE / name) for name in ("上集.mp4", "下集.mp4")]
        scenes = [row for i, path in enumerate(paths)
                  for row in evidence.scene_windows([], 12, path, i+1, i*12)]
        calls = []

        def grab(path, seconds, target):
            self.assertLess(seconds, 12)
            calls.append(path)
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(b"image")
            return True

        def analyze(parts, model):
            ids = {p["text"].split()[0] for p in parts if p.get("text", "").startswith("e")}
            return {"scenes": [{"id": sid, "visual": "交换信封" if sid == "e2s1" else "静止"} for sid in ids]}

        cues = [{"start": 20.25, "end": 23.5, "text": "保护证人"}]
        with tempfile.TemporaryDirectory() as tmp:
            result = evidence.observe(scenes, cues, Path(tmp), True, "vision", grab, analyze, Mock())
        self.assertEqual([calls.count(path) for path in paths], [6, 6])
        self.assertEqual([s["dialogue"] for s in result], ["", "", "", "保护证人"])
        chat = Mock(return_value="调包是为了保护证人")
        self.assertEqual(evidence.synopsis(result, chat, "model"), "调包是为了保护证人")
        prompt = chat.call_args.args[0]
        self.assertIn("交换信封", prompt)
        self.assertIn("保护证人", prompt)
        self.assertIn("e2s2", prompt)

    def test_late_beats_and_whole_plot_reach_normal_writer(self):
        beats = [dict(id=f"b{i:02}", start=f"00:00:{i:02}", what=f"事件{i}", importance=3,
                      type="动作", line="", emotion="", seconds=1) for i in range(50)]
        self.assertIn("事件49", story_graph.render_beat_block({"beats": beats}, limit=8))
        story = {"plot": "结尾解释调包是为了保护证人", "sources": [], "scenes": [{"end": 24}]}
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp)
            (out / "05-plot.md").write_text(story["plot"], encoding="utf8")
            evidence.save(out / "story_context.json", story)
            generated = {"text": "两只信封交换了位置。", "tries": 1, "check": {"ok": True}}
            with patch.object(evidence, "sources", return_value=[]), patch.object(review, "live"), \
                    patch.object(evidence, "revise_generated", side_effect=lambda lines, *args: lines), \
                    patch("script_spec.generate", return_value=generated) as write:
                review.stage_copy({"video": "fixture"}, out, {"wordCount": 65})
            self.assertIn(story["plot"], write.call_args.kwargs["story_block"])
        self.assertIn(story["plot"], runner.build_script_prompt({}, 65, "重复台词", plot_text=story["plot"]))

    def test_failed_middle_chunk_blocks_story_even_if_others_work(self):
        body = "\n".join(marker * 6100 for marker in ("甲", "乙", "丙"))
        def analyze(prompt, **kwargs):
            if "乙" * 50 in prompt:
                raise TimeoutError("middle")
            return {"beats": [{"what": "开场"}]}
        with self.assertRaisesRegex(RuntimeError, r"\[2\]"):
            story_graph.extract(body, llm=analyze)

    def test_whole_seconds_and_episode_filenames(self):
        for stamp, expected in [("00:06:34", 394), ("00:06:34.5", 394.5),
                                ("00:06:34,025", 394.025)]:
            self.assertEqual(story_graph._ts_to_seconds(stamp), expected)
        with self.assertRaises(ValueError):
            story_graph._ts_to_seconds("invalid")
        names = ["上集.mp4", "10.mp4", "下集.mp4", "2.mp4"]
        episodes = list(evidence.source_episodes(names))
        self.assertEqual(episodes, [1, 10, 3, 2])
        idx = review.build_episode_index({}, names)
        self.assertEqual([idx[i]["path"] for i in episodes], names)

    def test_quoted_sentences_and_unicode_pins(self):
        self.assertEqual(review.narration_sentences('有人说：“信在桌上。”然后他走了。'),
                         ['有人说：“信在桌上。”', '然后他走了。'])
        self.assertEqual(review.narration_sentences('He left. She stayed.'), ['He left.', 'She stayed.'])
        self.assertFalse(runner.pinned_matches_script([{"text": "он ушёл"}], [{"text": "он вошёл"}]))

    def test_final_edl_uses_local_scene_and_never_spills_into_next_scene(self):
        project = {"materials": [{"path": str(FIXTURE / name), "name": name, "duration": 12}
                                 for name in ("上集.mp4", "下集.mp4")], "config": {"narrationMode": "full"}}
        row = {"no": 1, "text": "换了信封。", "sceneId": "e2s2", "path": project["materials"][1]["path"],
               "epName": "下集.mp4", "episode": 2, "t": 3.25, "end": 7.625, "cueText": "交换信封"}
        cues = [{"text": text, "sentence": 0, "index": i, "duration": 4.0} for i, text in enumerate(("换了", "信封"))]
        with tempfile.TemporaryDirectory() as tmp, patch.object(runner, "emit"):
            edl, _, _ = runner._legacy_match_stage(project, cues, [], Path(tmp), grounded=[row])
        self.assertEqual([r["sceneId"] for r in edl], ["e2s2", "e2s2"])
        self.assertTrue(all(r["material"] == row["path"] and 3.25 <= r["start"] < r["sourceEnd"] <= 7.625 for r in edl))
        self.assertEqual(edl[0]["sourceEnd"], edl[1]["start"])

    def test_splits_cross_scene_draft_without_rewriting_confirmed_lines(self):
        story = {"plot": "先发现信封，最后解释动机"}
        def row(i, text, ok):
            return {"no": i, "text": text, "path": "source" if ok else "", "cueText": "证据" if ok else ""}
        checked = [row(1, "两个场景合成的一句。", False), row(2, "说出了动机。", True)]
        ask = Mock(side_effect=[{"lines": [r["text"] for r in checked]},
                                {"repairs": [{"line": 1, "sentences": ["第一场发现信封。", "第二场取走信封。"]}]}])
        with patch.object(evidence, "sentence_map", side_effect=[checked, checked]):
            lines = evidence.revise_generated([r["text"] for r in checked], story, None, "model", ask)
        self.assertEqual(lines, ["第一场发现信封。", "第二场取走信封。", "说出了动机。"])

    def test_same_length_edit_and_missing_or_invented_evidence(self):
        scene = evidence.scene_windows([], 4, "下集.mp4", 2, 12)[0]
        scene.update(picture="红信封向右移动", dialogue="信在桌上")
        story = {"sources": [], "scenes": [scene], "plot": "调换信封"}
        model = Mock(side_effect=[{"matches": [{"line": 1, "id": scene["id"], "kind": "visual", "quote": scene["picture"]}]},
                                  {"accepted": [{"line": 1, "id": scene["id"]}]},
                                  {"matches": [{"line": 1, "id": scene["id"], "kind": "visual", "quote": "向左移动"}]}])
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp)
            positive = evidence.sentence_map(["红信封向右。"], story, out, "model", model)
            self.assertEqual(positive, evidence.sentence_map(["红信封向右。"], story, out, "model", model))
            opposite = evidence.sentence_map(["红信封向左。"], story, out, "model", model)
            self.assertEqual(model.call_count, 3)
            self.assertEqual(positive[0]["episode"], 2)
            self.assertEqual(opposite[0]["frameFrom"], "unmatched")
            with self.assertRaisesRegex(ValueError, "缺少原片证据"):
                evidence.require_matches(opposite)


def live():
    import os
    import shutil
    model = os.environ.get("DSH_AI_VIDEO_TEXT_MODEL", "deepseek-account/deepseek-flash")
    for folder, has_action in [(FIXTURE, True), (FIXTURE / "no-swap", False)]:
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp)
            paths = [str(FIXTURE / "上集.mp4"), str(folder / "下集.mp4")]
            state = {"video": paths[0], "materials": paths, "vlm": True, "copyModel": model}
            shutil.copyfile(FIXTURE / "source.srt", out / "01-transcript.srt")
            review.stage_shots(state, out, {})
            review.stage_timeline(state, out, {})
            review.stage_plot(state, out, {})
            story = evidence.read(out / "story_context.json")
            assert "保护证人" in story["plot"]
            for i, line in enumerate(["红信封从左移到了右边。", "红信封从右移到了左边。", "有人说，换信是为了保护证人。"]):
                row, = evidence.sentence_map([line], story, out, model, review.llm_json)
                print(folder.name, line, row["epName"], row["t"], row["end"], row["frameFrom"])
                if i == 2:
                    assert row["episode"] == 2 and row["t"] <= 8.5 < row["end"]
                elif i == 0 and has_action:
                    assert row["episode"] == 2 and row["frameFrom"] == "visual" and row["t"] < 6.4 and row["end"] > 3.2
                else:
                    assert not row["path"]


if __name__ == "__main__":
    if sys.argv[1:] == ["--live"]:
        live()
    else:
        unittest.main()
