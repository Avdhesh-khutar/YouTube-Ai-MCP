#!/usr/bin/env python3
"""Offline-first Hindi motion-card video renderer for YouTube AI MCP.

Requires Python 3.10+, Pillow and FFmpeg/ffprobe. Optional narration uses
eSpeak NG's Hindi voice. When --voice is requested, missing/failed narration
is a hard error: silent output is never reported as a narrated render.
"""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import wave
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw, ImageFont

W, H = 1280, 720
BG = (13, 22, 42)
ACCENT = (255, 190, 70)
WHITE = (248, 250, 255)
MAX_SCENES = 40
MAX_TEXT = 1800


def run(cmd: list[str]) -> subprocess.CompletedProcess[str]:
    """Run a command and surface a useful, bounded diagnostic on failure."""
    try:
        return subprocess.run(cmd, check=True, text=True, capture_output=True)
    except FileNotFoundError as exc:
        raise RuntimeError(f"Required executable not found: {cmd[0]}") from exc
    except subprocess.CalledProcessError as exc:
        detail = (exc.stderr or exc.stdout or str(exc))[-2500:]
        raise RuntimeError(f"Command failed ({cmd[0]}): {detail}") from exc


def find_font(candidates: list[str], size: int) -> ImageFont.FreeTypeFont:
    for candidate in candidates:
        if Path(candidate).is_file():
            return ImageFont.truetype(candidate, size)
    raise RuntimeError(
        "Required font not found. Install fonts-noto-core (Hindi) and fonts-dejavu-core (Latin)."
    )


def hindi_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    name = "NotoSansDevanagari-Bold.ttf" if bold else "NotoSansDevanagari-Regular.ttf"
    return find_font([
        f"/usr/share/fonts/truetype/noto/{name}",
        f"/usr/share/fonts/opentype/noto/{name}",
    ], size)


def latin_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    name = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
    return find_font([
        f"/usr/share/fonts/truetype/dejavu/{name}",
    ], size)


def wrap_pixels(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont,
                max_width: int) -> list[str]:
    lines: list[str] = []
    for paragraph in text.splitlines() or [""]:
        words = paragraph.split()
        if not words:
            lines.append("")
            continue
        current = words[0]
        for word in words[1:]:
            candidate = f"{current} {word}"
            if draw.textbbox((0, 0), candidate, font=font)[2] <= max_width:
                current = candidate
            else:
                lines.append(current)
                current = word
        lines.append(current)
    return lines


def make_scene(title: str, body: str, number: int, out: Path) -> None:
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    d.rectangle((0, 0, 18, H), fill=ACCENT)
    d.ellipse((970, -230, 1450, 250), fill=(25, 43, 72))
    d.ellipse((1040, 470, 1450, 880), fill=(25, 43, 72))

    # Use a Latin font for the Latin-only brand line; Devanagari fonts may
    # not contain Latin glyphs, which previously produced square placeholders.
    d.text((80, 65), "YOUTUBE AI MCP  •  HINDI VIDEO",
           font=latin_font(22, True), fill=ACCENT)
    d.text((80, 145), f"{number:02d}", font=latin_font(48, True), fill=ACCENT)

    title_font = hindi_font(52, True)
    body_font = hindi_font(29, False)
    title_lines = wrap_pixels(d, title, title_font, 1060)
    body_lines = wrap_pixels(d, body, body_font, 1060)

    y = 235
    for line in title_lines[:3]:
        d.text((80, y), line, font=title_font, fill=WHITE)
        y += 68

    y = max(440, y + 18)
    for line in body_lines[:4]:
        if y > 610:
            break
        d.text((85, y), line, font=body_font, fill=(205, 216, 232))
        y += 43

    d.rectangle((80, 650, 1200, 655), fill=(60, 78, 108))
    im.save(out, format="PNG", optimize=True)


def srt_time(seconds: float) -> str:
    if seconds < 0:
        raise ValueError("SRT time cannot be negative.")
    ms = round(seconds * 1000)
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


def load_script(path: Path) -> tuple[str, list[dict[str, str]]]:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, UnicodeDecodeError, json.JSONDecodeError) as exc:
        raise ValueError(f"Could not read valid UTF-8 JSON input: {exc}") from exc
    if not isinstance(data, dict):
        raise ValueError("Input JSON root must be an object.")
    title = data.get("title")
    scenes = data.get("scenes")
    if not isinstance(title, str) or not title.strip():
        raise ValueError("Input must contain a non-empty string 'title'.")
    if not isinstance(scenes, list) or not scenes:
        raise ValueError("Input JSON must contain a non-empty 'scenes' array.")
    if len(scenes) > MAX_SCENES:
        raise ValueError(f"Input has {len(scenes)} scenes; maximum is {MAX_SCENES}.")
    normalized: list[dict[str, str]] = []
    for index, scene in enumerate(scenes, 1):
        if not isinstance(scene, dict):
            raise ValueError(f"Scene {index} must be an object.")
        stitle, body = scene.get("title"), scene.get("text")
        if not isinstance(stitle, str) or not stitle.strip():
            raise ValueError(f"Scene {index} needs a non-empty string 'title'.")
        if not isinstance(body, str) or not body.strip():
            raise ValueError(f"Scene {index} needs a non-empty string 'text'.")
        if len(stitle) > 180 or len(body) > MAX_TEXT:
            raise ValueError(f"Scene {index} exceeds the supported text length.")
        normalized.append({"title": stitle.strip(), "text": body.strip()})
    return title.strip(), normalized


def probe_media(path: Path) -> dict[str, Any]:
    result = run([
        "ffprobe", "-v", "error", "-show_entries",
        "format=duration:stream=codec_type,width,height,duration",
        "-of", "json", str(path),
    ])
    try:
        return json.loads(result.stdout)
    except json.JSONDecodeError as exc:
        raise RuntimeError(f"ffprobe returned invalid media metadata for {path.name}.") from exc


def validate_output(video: Path, expected_duration: float, require_voice: bool) -> dict[str, Any]:
    if not video.is_file() or video.stat().st_size < 1024:
        raise RuntimeError("Rendered MP4 is missing or unexpectedly small.")
    media = probe_media(video)
    streams = media.get("streams", [])
    video_streams = [s for s in streams if s.get("codec_type") == "video"]
    audio_streams = [s for s in streams if s.get("codec_type") == "audio"]
    if not video_streams:
        raise RuntimeError("Rendered MP4 contains no video stream.")
    v = video_streams[0]
    if v.get("width") != W or v.get("height") != H:
        raise RuntimeError(f"Expected {W}x{H} video; got {v.get('width')}x{v.get('height')}.")
    if require_voice and not audio_streams:
        raise RuntimeError("Hindi narration was requested but the MP4 has no audio stream.")
    duration = float(media.get("format", {}).get("duration") or 0)
    if duration <= 0 or abs(duration - expected_duration) > 1.5:
        raise RuntimeError(
            f"Unexpected video duration {duration:.2f}s; expected about {expected_duration:.2f}s."
        )
    if require_voice:
        audio_duration = float(audio_streams[0].get("duration") or duration)
        if abs(audio_duration - duration) > 1.5:
            raise RuntimeError("Narration and video durations are not synchronized.")
    return {
        "duration_seconds": round(duration, 2),
        "width": v["width"],
        "height": v["height"],
        "has_audio": bool(audio_streams),
        "video_bytes": video.stat().st_size,
    }


def render(input_path: Path, output_dir: Path, seconds_per_scene: int, voice: bool) -> dict[str, Any]:
    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        raise RuntimeError("Both FFmpeg and ffprobe are required.")
    if seconds_per_scene < 3 or seconds_per_scene > 60:
        raise ValueError("--seconds-per-scene must be between 3 and 60.")
    if voice and not shutil.which("espeak-ng"):
        raise RuntimeError("--voice was requested but espeak-ng is not installed.")

    title, scenes = load_script(input_path)
    if voice:
        voices = run(["espeak-ng", "--voices=hi"]).stdout
        if "hi" not in voices.lower() and "hindi" not in voices.lower():
            raise RuntimeError("eSpeak NG Hindi voice is unavailable; refusing to create a silent video.")

    output_dir.mkdir(parents=True, exist_ok=True)
    frames = output_dir / "scenes"
    frames.mkdir(parents=True, exist_ok=True)
    segments: list[Path] = []
    audio_files: list[Path] = []
    captions: list[str] = []

    for i, scene in enumerate(scenes, 1):
        png = frames / f"scene-{i:03}.png"
        make_scene(scene["title"], scene["text"], i, png)
        mp4 = frames / f"segment-{i:03}.mp4"
        run([
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            "-loop", "1", "-i", str(png), "-t", str(seconds_per_scene),
            "-vf", "zoompan=z='min(zoom+0.0005,1.04)':d=1:s=1280x720:fps=25,format=yuv420p",
            "-an", "-c:v", "libx264", "-preset", "ultrafast",
            "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(mp4),
        ])
        segments.append(mp4)
        start = (i - 1) * seconds_per_scene
        end = i * seconds_per_scene
        captions.append(
            f"{i}\n{srt_time(start)} --> {srt_time(end)}\n{scene['title']}. {scene['text']}\n"
        )
        if voice:
            wav = frames / f"voice-{i:03}.wav"
            run(["espeak-ng", "-v", "hi", "-s", "145", "-w", str(wav),
                 f"{scene['title']}. {scene['text']}"])
            if not wav.is_file() or wav.stat().st_size < 44:
                raise RuntimeError(f"eSpeak NG produced an empty narration file for scene {i}.")
            with wave.open(str(wav), "rb") as audio:
                if audio.getnframes() <= 0 or audio.getframerate() <= 0:
                    raise RuntimeError(f"Invalid narration WAV for scene {i}.")
            audio_files.append(wav)

    concat = frames / "concat.txt"
    concat.write_text(
        "".join(f"file '{segment.resolve().as_posix()}'\n" for segment in segments),
        encoding="utf-8",
    )
    silent_video = output_dir / "video-silent.mp4"
    run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
         "-f", "concat", "-safe", "0", "-i", str(concat),
         "-c", "copy", "-movflags", "+faststart", str(silent_video)])

    final_video = output_dir / "video.mp4"
    if voice:
        inputs: list[str] = []
        filters: list[str] = []
        for i, wav in enumerate(audio_files):
            inputs.extend(["-i", str(wav)])
            filters.append(f"[{i}:a]apad,atrim=duration={seconds_per_scene},asetpts=PTS-STARTPTS[a{i}]")
        joined = "".join(f"[a{i}]" for i in range(len(audio_files)))
        filters.append(f"{joined}concat=n={len(audio_files)}:v=0:a=1[aout]")
        video_index = len(audio_files)
        run([
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            *inputs, "-i", str(silent_video),
            "-filter_complex", ";".join(filters),
            "-map", f"{video_index}:v:0", "-map", "[aout]",
            "-c:v", "copy", "-c:a", "aac", "-b:a", "96k",
            "-movflags", "+faststart", "-t", str(seconds_per_scene * len(scenes)),
            str(final_video),
        ])
    else:
        shutil.copy2(silent_video, final_video)

    captions_path = output_dir / "captions.srt"
    captions_path.write_text("\n".join(captions), encoding="utf-8")
    thumbnail_path = output_dir / "thumbnail.png"
    shutil.copy2(frames / "scene-001.png", thumbnail_path)
    expected_duration = seconds_per_scene * len(scenes)
    media_info = validate_output(final_video, expected_duration, voice)

    metadata = {
        "title": title,
        "duration_seconds": media_info["duration_seconds"],
        "expected_duration_seconds": expected_duration,
        "scenes": len(scenes),
        "voice": media_info["has_audio"],
        "audio_codec_checked": voice,
        "resolution": f"{media_info['width']}x{media_info['height']}",
        "video_bytes": media_info["video_bytes"],
        "captions_file": "captions.srt",
        "thumbnail_file": "thumbnail.png",
        "note": "Offline motion-card render. Review narration pronunciation and visuals before upload.",
    }
    (output_dir / "metadata.json").write_text(
        json.dumps(metadata, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    if not captions_path.is_file() or captions_path.stat().st_size == 0:
        raise RuntimeError("SRT captions were not created.")
    if not thumbnail_path.is_file() or thumbnail_path.stat().st_size < 1024:
        raise RuntimeError("Thumbnail was not created.")
    print(json.dumps({"status": "success", "video": str(final_video), **metadata}, ensure_ascii=False))
    return metadata


def main() -> None:
    parser = argparse.ArgumentParser(description="Create a free Hindi motion-card video from a JSON script.")
    parser.add_argument("--input", required=True, help="JSON script with title and scenes [{title,text}]")
    parser.add_argument("--output", default="video-output")
    parser.add_argument("--seconds-per-scene", type=int, default=8)
    parser.add_argument("--voice", action="store_true", help="Require and include eSpeak NG Hindi narration")
    args = parser.parse_args()
    try:
        render(Path(args.input), Path(args.output), args.seconds_per_scene, args.voice)
    except (ValueError, RuntimeError) as exc:
        parser.exit(2, f"ERROR: {exc}\n")


if __name__ == "__main__":
    main()
