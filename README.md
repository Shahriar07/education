# বিজ্ঞান ভিডিও সিরিজ (ষষ্ঠ থেকে দশম শ্রেণি, NCTB)

Animated Bangla videos for the NCTB school curriculum, classes 6 to 10. Science comes first: so far class 6 (chapters 1, 9, 10, 11), class 7 (chapter 1) and class 8 (chapter 6); maths, English, physics, chemistry and biology are to follow, each in its own `class<N>/<subject>/` folder. Each video turns the figures and activities of one textbook chapter into motion. The video has no voice: the narration appears as captions, and the voice is recorded later, part by part.

This repository holds the instructions, scripts and source code, so that any computer can read the same instructions and rebuild the same videos. The rendered videos, the textbook PDF and the Python environment are not in git (see [What is not in git](#what-is-not-in-git)).

## Read first

| File | What it is |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Project facts: setup on each computer, the reference build and its commands, the chapter tables. At its end it imports the skill's `SKILL.md` and every rule file, so Claude Code reads them all |
| [`.claude/skills/science-video/`](.claude/skills/science-video/) | The skill `science-video`: [`SKILL.md`](.claude/skills/science-video/SKILL.md) (the stages of the work, the approval points, how to change a rule), [`rules/`](.claude/skills/science-video/rules/) (the rules for every video, one topic per file, each with its lessons table), [`templates/`](.claude/skills/science-video/templates/) (brief, plan, delivery note) and `bundle.py` (one Markdown file or a zip for use outside this project). The only copy of the rules |
| Online copy | Claude Doc "বিজ্ঞান ভিডিও সিরিজ: নির্দেশনা ও CLAUDE.md": https://claude.ai/artifact/SbedAWR74MootFgSQL74QL (one tab per file: `CLAUDE.md`, `SKILL.md`, and under it one sub-tab per rule file) |

A rule is changed only in its rule file (and its doc tab), as "Changing a rule" in `SKILL.md` describes; a project fact only in `CLAUDE.md` or this README (and the doc tab).

## Computers

| | Other laptop | Home PC |
|---|---|---|
| Project root | `D:\Personal\Self-Study\education\education` | `D:\Projects\AI-educational-video\education` |
| Textbooks | `Science_compressed.pdf` in the root | `C:\Users\H M Shahriar\Downloads\books\` (class 6 science is `Science_compressed-6.pdf`; also class 7, class 8 and class 9-10) |
| Used for | Class 6 chapters 10 and 11 | Class 6 chapters 1 and 9, class 7 chapter 1, class 8 chapter 6; review and backup |

Both are clones of this repository. Pull `main` before starting, work on a branch, and merge through a pull request, so the two computers do not change the same file at once.

## Videos

Videos are kept by class and subject: `class<N>/<subject>/<video folder>/` (2026-12-08). Each video folder reaches the shared `science-video-template/` and `.venv/` through `../../../`. `make_video.bat` takes either the full path or the folder name alone.

### ষষ্ঠ শ্রেণি, বিজ্ঞান (class 6 science)

| Folder | Video | Lessons | Parts | Length | Status |
|---|---|---|---|---|---|
| [`class6/science/class6-ch01-biggan-1/`](class6/science/class6-ch01-biggan-1/) | বিজ্ঞান, পরীক্ষণ ও পরিমাপের একক | অধ্যায় ১, পাঠ ১-৫ | 35 | 11:15 | Finished 2026-12-03. Style set ক; built as review images first, rendered after approval; timed at my measured reading pace |
| [`class6/science/class6-ch01-biggan-2/`](class6/science/class6-ch01-biggan-2/) | একক পদ্ধতি এবং দৈর্ঘ্য, ভর ও সময়ের পরিমাপ | অধ্যায় ১, পাঠ ৬-৯ | 30 | 12:07 | Finished 2026-12-03. Style set খ (the first) |
| [`class6/science/class6-ch01-biggan-3/`](class6/science/class6-ch01-biggan-3/) | ক্ষেত্রফল, আয়তন ও তাপমাত্রার পরিমাপ | অধ্যায় ১, পাঠ ১০-১২ ও তাপমাত্রা | 33 | 14:09 | Finished 2026-12-04. Style set ক; last video of chapter 1 |
| [`class6/science/class6-ch09-alo-1/`](class6/science/class6-ch09-alo-1/) | আলো কীভাবে চলে ও আমরা কীভাবে দেখি | অধ্যায় ৯, পাঠ ১-৩ | 32 | 9:29 | Finished; replaces `class6/science/class6-ch09-alo/`. Narration without book mentions, 2026-12-01 |
| [`class6/science/class6-ch09-alo-2/`](class6/science/class6-ch09-alo-2/) | আলোর প্রতিফলন, দর্পণ ও প্রতিবিম্ব | অধ্যায় ৯, পাঠ ৪-১০ | 35 | 11:29 | Rendered 2026-11-28; 10 parts re-rendered 2026-12-01 (narration no longer cites the book or says হুক); waiting for notes; ends chapter 9 |
| [`class6/science/class6-ch09-alo/`](class6/science/class6-ch09-alo/) | আলো কী ও কীভাবে চলে | অধ্যায় ৯, পাঠ ১-২ | 31 | 9:31 | Partly rendered: 20 of 31 parts (stopped at `s06_p04`). Older 2D build, see below |
| [`class6/science/class6-ch10-goti-1/`](class6/science/class6-ch10-goti-1/) | স্থিতি ও গতি কী | অধ্যায় ১০, পাঠ ১-২ | 32 | 9:29 | Finished. Narration without book mentions, 2026-12-01 |
| [`class6/science/class6-ch10-goti-2/`](class6/science/class6-ch10-goti-2/) | নানা প্রকার গতি | অধ্যায় ১০, পাঠ ৩-৮ | 34 | 9:45 | Finished. Narration without book mentions, 2026-12-01 |
| [`class6/science/class6-ch10-goti-3/`](class6/science/class6-ch10-goti-3/) | দূরত্ব ও সরণ, দ্রুতি ও বেগ | অধ্যায় ১০, পাঠ ৯-১২ | 30 | 9:18 | Finished. Narration without book mentions, 2026-12-01 |
| [`class6/science/class6-ch11-bol-1/`](class6/science/class6-ch11-bol-1/) | বল ও সরল যন্ত্র কী | অধ্যায় ১১, পাঠ ১-৩ | 35 | 9:45 | Finished. Narration without book mentions, 2026-12-01 |
| [`class6/science/class6-ch11-bol-2/`](class6/science/class6-ch11-bol-2/) | লিভার, হেলানো তল, কপিকল ও মানবদেহ | অধ্যায় ১১, পাঠ ৪-১২ | 39 | 12:34 | Finished. Narration without book mentions, 2026-12-01; lever rule in both book forms, in colour, 2026-12-02 |

### সপ্তম শ্রেণি, বিজ্ঞান (class 7 science)

| Folder | Video | Lessons | Parts | Length | Status |
|---|---|---|---|---|---|
| [`class7/science/class7-ch01-onujib-1/`](class7/science/class7-ch01-onujib-1/) | অণুজীব জগৎ, ভাইরাস ও ব্যাকটেরিয়া | অধ্যায় ১, পাঠ ১-৪ | 29 | 13:28 | Finished 2026-12-05. Style set খ; first class 7 video |
| [`class7/science/class7-ch01-onujib-2/`](class7/science/class7-ch01-onujib-2/) | ছত্রাক, শৈবাল, অ্যামিবা ও এন্টামিবা | অধ্যায় ১, পাঠ ৫-৭ | 31 | 14:36 | Finished 2026-12-06. Style set ক; ends chapter 1 |

### অষ্টম শ্রেণি, বিজ্ঞান (class 8 science)

| Folder | Video | Lessons | Parts | Length | Status |
|---|---|---|---|---|---|
| [`class8/science/class8-ch05-somonnoy-1/`](class8/science/class8-ch05-somonnoy-1/) | উদ্ভিদে সমন্বয় ও হরমোন | অধ্যায় ৫, পাঠ ১-৩ | 25 | 12:13 | Finished 2026-12-12. Style set খ; plant toolkit `PL85` in `zones851.js`, places in `zones851b.js`, 2D helpers in `bio851.js` |
| [`class8/science/class8-ch06-poromanu-1/`](class8/science/class8-ch06-poromanu-1/) | পরমাণুর গঠন, পারমাণবিক সংখ্যা ও আইসোটোপ | অধ্যায় ৬, পাঠ ১-৮ | 31 | 14:09 | Finished 2026-12-08. Style set খ; places in `zones81.js`, atom pictures in `atom81.js` |
| [`class8/science/class8-ch06-poromanu-2/`](class8/science/class8-ch06-poromanu-2/) | ইলেকট্রন বিন্যাস ও আয়ন | অধ্যায় ৬, পাঠ ৯-১৩ | 28 | 13:33 | Finished 2026-12-11, re-rendered 2026-12-12 after notes. Style set ক; places in `zones82.js`, atom pictures in `atom82.js` |
| [`class8/science/class8-ch07-mohakorsho-1/`](class8/science/class8-ch07-mohakorsho-1/) | মহাকর্ষ, অভিকর্ষ ও অভিকর্ষজ ত্বরণ | অধ্যায় ৭, পাঠ ১-৩ | 27 | 14:08 | Approved as images 2026-12-12, ready to render (in `render-queue.txt`). Style set ক; places in `zones87.js`, 2D helpers in `grav87.js` |
| [`class8/science/class8-ch07-mohakorsho-2/`](class8/science/class8-ch07-mohakorsho-2/) | ভর, ওজন ও ওজনহীনতা | অধ্যায় ৭, পাঠ ৪-৮ | 28 | 12:47 | Approved as images 2026-12-12, ready to render (in `render-queue.txt`). Style set খ; ends chapter 7; 2D spring balance in `grav87b.js` |

New videos start from a copy of the latest finished 3D video folder (see "Reference build" in `CLAUDE.md`).

Each video folder contains:

| Path | What it is |
|---|---|
| `plan.md` | The approved plan: scenes, parts, table of textbook figures, physics, approved changes from the book (video 2 on) |
| `script.md` | The full script with every part's on-screen text and narration. Generated from the parts by `render.py script`; do not edit by hand |
| `parts/sNN_pMM.js` | One file per part: its narration segments and its draw function. The narration lives only here |
| `index.html`, `stage.js`, `world3d.js`, `draw2d.js` | The page, the part registry and overlay helpers, the three.js world (in metres), and the 2D drawings |
| `render.py` | Renders and joins the clips (commands below) |
| `out/parts-list.md`, `out/video.srt`, `out/delivery-note.md` | Parts list with start times, captions, and the delivery note (physics used, changes from the book, checks done) |

From video 3 on, new places live in their own files next to `world3d.js` (`zones3.js`, `zones11.js`).

`class6/science/class6-ch09-alo/` is the older build of the light video and works differently: 2D only (SVG drawings, no three.js), using `science-video-template/core.js` and `parts.js`; the narration is in `narration.json` (`gen.py` turns it into `narration.js`), the part notes in `parts_meta.json`, and `deliver.py` writes the script, captions and parts list. Its commands are at the end of [`class6/science/class6-ch09-alo/out/delivery-note.md`](class6/science/class6-ch09-alo/out/delivery-note.md). Do not copy it for a new video.

[`science-video-template/`](science-video-template/) holds the shared fonts (Hind Siliguri), `lib/three.min.js` and `core.js` (used by `class6/science/class6-ch09-alo/`). Its scene files `s1.js` to `s9.js` are the first, nine-scene build of the light video, and its `render.py` is the old per-scene one: do not use them for new videos.

[`science-video-template/hand/`](science-video-template/hand/) is the hand that holds the pen: a 3D model of a right hand built from real bone lengths, with one smooth skin, fitted to a photo of a real writing hand (12 measured points and the photo's whole outline), and rendered once to `hand_side.png`. Every video uses that picture through `handPen` and `handWrite` in `draw2d.js`. The first version is kept in [`hand_v1/`](science-video-template/hand_v1/).

| File | What it does |
|---|---|
| `hand3d.js` | Skeleton: palm, four fingers, thumb, forearm, sleeve; bone lengths and proportions |
| `skin.js` | One smooth skin over the skeleton, knuckles, crease shading, nails |
| `fit.js` | Fits camera, joint angles, proportions and the pen to the photo; keeps the grip correct |
| `pose.js`, `fit_pose.js` | The pose and views; `fit_pose.js` is written by the fit |
| `solve.js` | Older helper: finger angles for a given pen line |
| `make_hand.py` | Runs the fit and renders the picture |
| `make_grip.py` | The hand closed round a rod (same bones and skin), rendered to `hand_grip.png` and `grip.json`; used in chapter 11 through `handGrip` in `zones11.js` |
| `make_pose.py` | Open hands: `hand_push.png` (palm flat, pushing) and `hand_point.png` (index finger pressing), with their anchors in `poses.json` |

To fit to a photo (the photo is only read, never stored in the project) and render:

```bash
.venv\Scripts\python.exe -X utf8 science-video-template\hand\make_hand.py fit path\to\photo.jpg
```

```bash
.venv\Scripts\python.exe -X utf8 science-video-template\hand\make_hand.py
```

Then copy the numbers in `hand.json` (pen tip, angle, `penPx`) into `HAND_IMG` in each video's `draw2d.js`.

## Setting up on a new computer

1. Clone the repository.
2. Get the NCTB textbooks for the class and subject (scanned PDFs without a text layer). On the other laptop the class 6 science book is `Science_compressed.pdf` in the root; on the home PC the science books for classes 6 to 10 are in `C:\Users\H M Shahriar\Downloads\books\` and `D:\Projects\AI-educational-video\` (see `CLAUDE.md`). It is only needed for reading the chapters, not for rendering. Add the new computer's paths to the table in `CLAUDE.md`.
3. Install Google Chrome and Python 3.
4. Create the Python environment in the root (it stays inside the project; nothing is installed system-wide):

   ```bash
   python -m venv .venv
   ```

   ```bash
   .venv\Scripts\python.exe -m pip install playwright imageio-ffmpeg
   ```

   `imageio-ffmpeg` brings its own ffmpeg with libx264. Playwright drives the installed Google Chrome, so `playwright install` is not needed.

## Rendering

Run every command from inside a video folder:

```bash
cd class6/science/class6-ch10-goti-2
```

| Command | What it does |
|---|---|
| `..\..\..\.venv\Scripts\python.exe -X utf8 render.py info` | Length of every part |
| `..\..\..\.venv\Scripts\python.exe -X utf8 render.py stills s05_p03 2 8 14` | Check frames of one part at the given seconds |
| `..\..\..\.venv\Scripts\python.exe -X utf8 render.py phone s05_p03:4 s07_p01:9` | Frames shrunk to phone size (640x360), tiled into `out\phone.png`. Every word must be readable |
| `..\..\..\.venv\Scripts\python.exe -X utf8 render.py clip s05_p03` | Render one part to `out\s05_p03.mp4` (`clip all` renders every part, about 30 minutes: run it in the background) |
| `..\..\..\.venv\Scripts\python.exe -X utf8 render.py join` | Join the clips without re-encoding into `out\video.mp4`, and write `out\video.srt` and `out\parts-list.md` |
| `..\..\..\.venv\Scripts\python.exe -X utf8 render.py script` | Rewrite the scenes of `script.md` from the parts (after any narration change) |
| `..\..\..\.venv\Scripts\python.exe -X utf8 render.py chunks` | Split the joined video at part boundaries into pieces of at most 30 MB in `out\send\`, for sending to a phone |

After a change to one part, render only that part and run `join` again.

## Regenerating a video without the agent

Every finished video can be rebuilt from its code by one file in the project root, with no AI agent: [`make_video.py`](make_video.py), or [`make_video.bat`](make_video.bat) on Windows. Double-click `make_video.bat` and type the number of the video; or run it from a terminal in the project root with options:

| Command | What it does |
|---|---|
| `make_video.bat` | Lists the videos, asks which one, renders every part, joins them and splits into 30 MB pieces |
| `make_video.bat class6/science/class6-ch10-goti-2` | The same for that video |
| `make_video.bat class6/science/class6-ch10-goti-2 --parts s05_p03 s07_p01` | Only those parts, then joins again |
| `make_video.bat class6/science/class6-ch10-goti-2 --scenes 5 7` | Every part of scenes 5 and 7, then joins again |
| `make_video.bat class6/science/class6-ch10-goti-2 --changed` | Only parts with no clip yet, or whose code changed since their clip was made (after `git pull`) |
| `make_video.bat class6/science/class6-ch10-goti-2 --mark-done` | Records the clips already in `out\` as up to date (once, for clips made before `make_video.py` existed) |
| `make_video.bat class6/science/class6-ch10-goti-2 --list` | The video's parts with their length and title |
| `make_video.bat --queue` | Every video listed in `render-queue.txt` (the videos approved as images), one after another; a finished video is taken off the list |
| `make_video.bat --queue --changed` | The same, but only parts whose code changed (after Claude fixed a video and put it back in the queue) |
| `make_video.bat class8-ch05-somonnoy-2 class8-ch05-somonnoy-3` | Several videos, one after another |
| `make_video.bat --check` | Checks Python, `.venv`, Chrome and the fonts, and stops |
| `make_video.bat --help` | Every option |

Other options: `--workers N` (parts rendered at once; the default comes from the CPU count and free memory, at most 6), `--batch N` (parts per Chrome process, default 3), `--no-join`, `--no-chunks`, `--chunk-mb MB`, `--allow-missing` (join even if a part has no clip), `--dry-run` (show what would be rendered), `--no-1440` (no upload copy), `--no-ends` (no end-frame sheet), `--chrome PATH`.

What it does:

- The first run creates `.venv` in the project root and installs `playwright` and `imageio-ffmpeg` into it (internet needed once). Only Python 3 and Google Chrome must be installed.
- It calls the video's own `render.py` (`info`, `clip`, `join`, `chunks`), so a video is always rebuilt by the code that made it. Parts are rendered several at a time, at most 3 per fresh Chrome process, so memory does not run out; a part that fails is tried once more on its own.
- It joins only when every part has a clip, and says which parts are missing.
- After joining it makes `out\video_1440.mp4` (2560x1440, for YouTube) and `out\ends.jpg` (one frame 0.6 s before the end of every part, five a row in part order: look at it for anything cut off or covered at the end of a part).
- With several videos, a video that fails does not stop the others; a summary at the end says which ones were done.
- `--changed` compares a fingerprint of each part's code (its part file and the shared page, world, zone and template files) with the one recorded when its clip was made, in `out\make-state.json` (not in git). Logs are in `out\make-*.log`.

## What is not in git

[`.gitignore`](.gitignore) keeps these out, because they are large or can be made again:

| Left out | How to get it back |
|---|---|
| `*.mp4` (every clip and joined video, about 450 MB) | `render.py clip all`, then `join` |
| `*.pdf` (the textbook) | Download it again (step 2 above) |
| `*.zip` | Old copies of the project; not needed |
| `.venv/` | Step 4 above |
| `out/send/`, `out/*.png`, `out/*.jpg`, `out/*.log`, `out/info.json`, `out/list.txt` | Made again by `render.py` |

Everything else, including the `.srt` captions, the parts lists and the delivery notes, stays in git.
