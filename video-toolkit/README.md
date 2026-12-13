# AfroKernel Shorts toolkit

The scripts that made Episode 2 ("Most servers have no screen"). Kept here as a backup so
future episodes can be produced the same way. They are not part of the website build.

| File | What it does |
| --- | --- |
| script.txt | The narration, with `[[slnc N]]` pauses (N = milliseconds) |
| align.py | Lines up every word of script.txt with the voice file (ep2.aiff) -> timing.json |
| plan.py | When each typed command, sound effect and counter happens |
| sfx.py | Builds the sound effects and background beat, mixes them with the voice, normalises to -14 LUFS |
| penguin2.py | Draws the penguin presenter in all poses and expressions (from afrokernel-logo.svg) |
| render2.py | Draws every scene, the word-by-word captions and the penguin, and encodes the video |

## Making the voice (on the Mac)

    say -v "Zoe (Premium)" -r 180 -f script.txt -o ep2.aiff

## Producing a video (Linux, Python 3)

Needs: ffmpeg, rsvg-convert (librsvg2-tools), the Inter font, DejaVu Sans Mono,
and the Python packages numpy, scipy, opencv-python and pillow.

    python3 align.py            # writes timing.json
    python3 penguin2.py         # penguin images into a/
    python3 sfx.py              # mix_music.wav and mix_nomusic.wav
    python3 render2.py part 0 535 & python3 render2.py part 535 1070; wait
    # then join the parts and add the sound with ffmpeg (see the end of the episode notes)

Each new episode needs its own scenes in render2.py and its own events in plan.py;
the alignment, captions, penguin, sound and encoding parts are reused as they are.
