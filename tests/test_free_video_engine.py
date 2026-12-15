import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import free_video_engine as engine


class ScriptValidationTests(unittest.TestCase):
    def write_json(self, folder: str, payload: object) -> Path:
        path = Path(folder) / "script.json"
        path.write_text(json.dumps(payload, ensure_ascii=False), encoding="utf-8")
        return path

    def test_accepts_valid_hindi_script(self):
        with tempfile.TemporaryDirectory() as folder:
            path = self.write_json(folder, {
                "title": "हिंदी वीडियो",
                "scenes": [{"title": "पहला दृश्य", "text": "यह एक परीक्षण है।"}],
            })
            title, scenes = engine.load_script(path)
            self.assertEqual(title, "हिंदी वीडियो")
            self.assertEqual(len(scenes), 1)

    def test_rejects_empty_scenes(self):
        with tempfile.TemporaryDirectory() as folder:
            path = self.write_json(folder, {"title": "खाली", "scenes": []})
            with self.assertRaisesRegex(ValueError, "non-empty"):
                engine.load_script(path)

    def test_rejects_missing_scene_text(self):
        with tempfile.TemporaryDirectory() as folder:
            path = self.write_json(folder, {
                "title": "गलत", "scenes": [{"title": "दृश्य"}],
            })
            with self.assertRaisesRegex(ValueError, "text"):
                engine.load_script(path)

    def test_rejects_non_object_scene(self):
        with tempfile.TemporaryDirectory() as folder:
            path = self.write_json(folder, {"title": "गलत", "scenes": ["दृश्य"]})
            with self.assertRaisesRegex(ValueError, "must be an object"):
                engine.load_script(path)

    def test_rejects_too_many_scenes(self):
        with tempfile.TemporaryDirectory() as folder:
            path = self.write_json(folder, {
                "title": "बहुत अधिक", "scenes": [
                    {"title": f"दृश्य {i}", "text": "विवरण"} for i in range(41)
                ],
            })
            with self.assertRaisesRegex(ValueError, "maximum"):
                engine.load_script(path)


class SubtitleAndOutputTests(unittest.TestCase):
    def test_srt_timestamp_format(self):
        self.assertEqual(engine.srt_time(0), "00:00:00,000")
        self.assertEqual(engine.srt_time(61.234), "00:01:01,234")
        self.assertEqual(engine.srt_time(3661.999), "01:01:01,999")

    def test_srt_rejects_negative_time(self):
        with self.assertRaises(ValueError):
            engine.srt_time(-0.1)

    def test_output_validation_rejects_missing_audio_when_voice_required(self):
        with tempfile.TemporaryDirectory() as folder:
            video = Path(folder) / "video.mp4"
            video.write_bytes(b"x" * 2048)
            mocked = {
                "streams": [{"codec_type": "video", "width": 1280, "height": 720}],
                "format": {"duration": "8.0"},
            }
            with patch.object(engine, "probe_media", return_value=mocked):
                with self.assertRaisesRegex(RuntimeError, "no audio stream"):
                    engine.validate_output(video, 8, True)

    def test_output_validation_rejects_wrong_resolution(self):
        with tempfile.TemporaryDirectory() as folder:
            video = Path(folder) / "video.mp4"
            video.write_bytes(b"x" * 2048)
            mocked = {
                "streams": [{"codec_type": "video", "width": 640, "height": 360}],
                "format": {"duration": "8.0"},
            }
            with patch.object(engine, "probe_media", return_value=mocked):
                with self.assertRaisesRegex(RuntimeError, "Expected 1280x720"):
                    engine.validate_output(video, 8, False)


if __name__ == "__main__":
    unittest.main()
