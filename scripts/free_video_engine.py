#!/usr/bin/env python3
"""Free, offline-first Hindi video builder for YouTube AI MCP.

Requires: Python 3.10+, Pillow, FFmpeg; optional espeak-ng for narration.
Creates an MP4, SRT captions, scene PNGs and a thumbnail without paid APIs.
"""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import textwrap
import wave
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

W, H = 1280, 720
BG = (13, 22, 42)
ACCENT = (255, 190, 70)
WHITE = (248, 250, 255)


def run(cmd: list[str]) -> None:
    subprocess.run(cmd, check=True)


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    candidates = [
        "/usr/share/fonts/truetype/noto/NotoSansDevanagari-Bold.ttf" if bold else "/usr/share/fonts/truetype/noto/NotoSansDevanagari-Regular.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for candidate in candidates:
        if Path(candidate).exists():
            return ImageFont.truetype(candidate, size)
    return ImageFont.load_default()


def make_scene(title: str, body: str, number: int, out: Path) -> None:
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    # Simple editorial motion-card style, with strong contrast and safe margins.
    d.rectangle((0, 0, 18, H), fill=ACCENT)
    d.ellipse((970, -230, 1450, 250), fill=(25, 43, 72))
    d.ellipse((1040, 470, 1450, 880), fill=(25, 43, 72))
    d.text((80, 65), "YOUTUBE AI MCP  •  HINDI VIDEO", font=font(24, True), fill=ACCENT)
    d.text((80, 145), f"{number:02d}", font=font(52, True), fill=ACCENT)
    d.multiline_text((80, 245), "\n".join(textwrap.wrap(title, width=27)), font=font(54, True), fill=WHITE, spacing=16)
    d.multiline_text((85, 440), "\n".join(textwrap.wrap(body, width=48)[:3]), font=font(30), fill=(205, 216, 232), spacing=12)
    d.rectangle((80, 650, 1200, 655), fill=(60, 78, 108))
    im.save(out, quality=95)


def srt_time(seconds: float) -> str:
    ms = int(seconds * 1000)
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


def main() -> None:
    p = argparse.ArgumentParser(description="Create a free Hindi motion-card video from a JSON script.")
    p.add_argument("--input", required=True, help="JSON file with title and scenes [{title,text}]")
    p.add_argument("--output", default="video-output")
    p.add_argument("--seconds-per-scene", type=int, default=8)
    p.add_argument("--voice", action="store_true", help="Use espeak-ng if installed")
    args = p.parse_args()

    if not shutil.which("ffmpeg"):
        raise SystemExit("FFmpeg is required but was not found.")
    data = json.loads(Path(args.input).read_text(encoding="utf-8"))
    scenes = data.get("scenes") or []
    if not scenes:
        raise SystemExit("Input JSON must contain a non-empty scenes array.")

    out = Path(args.output)
    frames = out / "scenes"
    frames.mkdir(parents=True, exist_ok=True)
    title = str(data.get("title", "Hindi Video"))
    duration = max(3, args.seconds_per_scene)
    segments: list[Path] = []
    captions: list[str] = []
    audio_files: list[Path] = []

    for i, scene in enumerate(scenes, 1):
        stitle = str(scene.get("title", f"Scene {i}"))
        body = str(scene.get("text", ""))
        png = frames / f"scene-{i:03}.png"
        make_scene(stitle, body, i, png)
        mp4 = frames / f"segment-{i:03}.mp4"
        # Gentle zoom creates movement without external footage or paid services.
        run(["ffmpeg", "-y", "-loop", "1", "-i", str(png), "-t", str(duration),
             "-vf", "zoompan=z='min(zoom+0.0005,1.04)':d=1:s=1280x720:fps=25,format=yuv420p",
             "-an", "-c:v", "libx264", "-preset", "ultrafast", "-pix_fmt", "yuv420p", str(mp4)])
        segments.append(mp4)
        start, end = (i - 1) * duration, i * duration
        captions.append(f"{i}\n{srt_time(start)} --> {srt_time(end)}\n{stitle}. {body}\n")
        if args.voice and shutil.which("espeak-ng"):
            wav = frames / f"voice-{i:03}.wav"
            run(["espeak-ng", "-v", "hi", "-s", "145", "-w", str(wav), f"{stitle}. {body}"])
            audio_files.append(wav)

    concat = frames / "concat.txt"
    concat.write_text("".join(f"file '{x.resolve()}'\n" for x in segments), encoding="utf-8")
    silent_video = out / "video-silent.mp4"
    run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat), "-c", "copy", str(silent_video)])

    final_video = out / "video.mp4"
    if audio_files:
        # Concatenate speech clips with silence padding to keep scene timing aligned.
        inputs: list[str] = []
        filters: list[str] = []
        for i, wav in enumerate(audio_files):
            inputs += ["-i", str(wav)]
            filters.append(f"[{i}:a]apad=pad_dur={duration},atrim=0:{duration}[a{i}]")
        joined = "".join(f"[a{i}]" for i in range(len(audio_files)))
        filters.append(f"{joined}concat=n={len(audio_files)}:v=0:a=1[aout]")
        video_input_index = len(audio_files)
        run(["ffmpeg", "-y", *inputs, "-i", str(silent_video),
             "-filter_complex", ";".join(filters),
             "-map", f"{video_input_index}:v", "-map", "[aout]", "-c:v", "copy",
             "-c:a", "aac", "-shortest", str(final_video)])
    else:
        shutil.copy2(silent_video, final_video)

    (out / "captions.srt").write_text("\n".join(captions), encoding="utf-8")
    shutil.copy2(frames / "scene-001.png", out / "thumbnail.png")
    (out / "metadata.json").write_text(json.dumps({
        "title": title, "duration_seconds": duration * len(scenes),
        "scenes": len(scenes), "voice": bool(audio_files),
        "note": "Offline motion-card render; verify Hindi font and narration before publishing."
    }, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Created: {final_video}")


if __name__ == "__main__":
    main()
