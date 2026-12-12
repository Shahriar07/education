# CLAUDE.md: Bangla science video series

This is the project instruction file for Claude Code. Keep it in the project root. It holds the facts of this project (computers, paths, the reference build, the chapter tables). The rules for every video, and how we work, are in the skill `science-video` (`.claude/skills/science-video/`): `SKILL.md` gives the stages and how to change a rule, and `rules/` holds the rules, one topic per file. This file imports all of them at the end.

An online copy, readable and editable from any computer, is the Claude Doc "বিজ্ঞান ভিডিও সিরিজ: নির্দেশনা ও CLAUDE.md": https://claude.ai/artifact/SbedAWR74MootFgSQL74QL (one tab per file: this file, `SKILL.md`, and under it one sub-tab per rule file). Whenever you change any of these files, make the same change in its tab, and before starting work read the doc for edits the user made there and bring them into these files.

## Project setup on this computer

This project lives on two computers, each with a clone of the same git repository (GitHub `Shahriar07/education`). Check which one you are on before using a path. Pull `main` before starting work, and work on a branch with a pull request, so the two computers never edit the same file at once.

| | Other laptop | Home PC |
|---|---|---|
| Project root | `D:\Personal\Self-Study\education\education` (moved here from `C:\Users\h.m.shahriar\Downloads\goti` on 2026-11-18) | `D:\Projects\AI-educational-video\education` (cloned 2026-11-25) |
| Class six science book | `Science_compressed.pdf` in the root | `C:\Users\H M Shahriar\Downloads\books\Science_compressed-6.pdf` (the path contains spaces: always quote it). The same folder has the class 7, class 8 and class 9-10 books |
| Class seven science book | not yet copied | `D:\Projects\AI-educational-video\Science_compressed-7.pdf` (outside the project root; 166 pages, about 60 MB, no text layer). The class 6, 8 and 9-10 books are in the same folder |
| Class eight science book | not yet copied | `D:\Projects\AI-educational-video\Secondary (BV)-2026_Class 8_Science_compressed.pdf` (outside the project root, about 41 MB; the path contains spaces and brackets: always quote it) |
| Python environment | `.venv` in the root | `.venv` in the root (set up 2026-11-26; chapter 9 video 1 was rendered with it) |
| Used for | Class 6 chapters 10 and 11 | Class 6 chapters 1 and 9, class 7 chapter 1, class 8 chapter 6 (both videos) and chapter 5 (video 1); review and backup |

- `C:\Users\H M Shahriar\Downloads\books` on the home PC is where chapter 9 was first built (`class6-ch09-alo\`, using `template\`). Its source is now in this repository as `class6\science\class6-ch09-alo\`. Read the textbooks there, but do not build in that folder.

- The book has 139 pages, about 38 MB, and no text layer: text extraction returns nothing. To read it, render the needed pages to images and look at them. Render only the pages of the chapter you need, not the whole book.
- PDF page numbers differ from printed page numbers. In the class six book, PDF page = printed page + 5 for chapters nine and ten. Check the offset again for other chapters and books.
- Before planning any video, read the whole chapter from the PDF, including the exercise pages, and build the table of figures and activities from what you actually see. Send me the brief of the textbook first, then the plan (see "How to work").
- On the other laptop the Read tool cannot render PDF pages (no poppler). What works: copy the PDF into a scratch folder under a non-.pdf name, serve the folder with `python -m http.server` on 127.0.0.1, and render the pages with pdf.js (cdnjs) in the built-in browser, then screenshot them. Navigating straight to a .pdf opens a save dialog for the user, so do not.
- Where videos are kept: never anywhere under a `.claude` folder (my rule, 2026-11-24: it would fill drive C). Every video goes in its own folder under `class<N>\<subject>\` in the project root (see the table above and "Layout" below): `<video folder>\out\` (full video, clips, `send\`). When working in a git worktree under `.claude\worktrees\`, the rendered files still go to that folder; `render.py` from video 3 on does this by itself. Keep temporary pages, frames and PDF copies small and delete them when done. Never use one computer's path on the other. On any further computer, use the folder that holds this CLAUDE.md as the project root, and if it is not clear, ask me once and add a column to the table above.
- Layout (2026-12-08, by class and subject, because maths, English, physics, chemistry and biology are coming): the shared template folder and `.venv` in the root; every video in `class<N>\<subject>\<video folder>\` (`class6\science\class6-ch10-goti-1\`, `class7\science\class7-ch01-onujib-2\`), so a video folder is three levels below the root and reaches the template and `.venv` through `..\..\..\`. A new subject gets its own folder (`class7\maths\`). Each video folder has `parts/` (one source file per part, `s05_p03.js`), `out/` (clips, joined video, srt, parts list) and `script.md`.
- Rendering needs Python with Playwright, Google Chrome, ffmpeg, and the Hind Siliguri font files from the template. Do not install these system-wide. On each computer they are in `.venv` in the project root (`playwright` and `imageio-ffmpeg`, which carries an ffmpeg with libx264); Playwright drives the installed Google Chrome. Run everything as `..\..\..\.venv\Scripts\python.exe -X utf8 render.py ...` from the video folder. Check that these work before building, and tell me what is missing.
- The `render.py` inside the template is the old per-scene one from video 1 (Linux Chrome path). Do not use it.

### Reference build: `class6\science\class6-ch10-goti-1\` (start every new video from a copy of the latest finished 3D video folder, by date; never from `class6\science\class6-ch09-alo\`)

| File | What it is | Copy as is? |
|---|---|---|
| `index.html` | Page: canvas (3D) under SVG (drawings) under HTML (captions, cards); styles; the list of part scripts in play order | Yes; replace the part list |
| `stage.js` | Part registry `part(name, meta, segments, draw)`, frame renderer, and overlay helpers: `pin`, `lab`, `observer`, `placed`, `whoTag`, `arrow2`, `backArrows`, `readout`, `figTag`, `badge` | Yes; change `CHIP` |
| `world3d.js` | three.js world in metres: street with buildings, lamp posts, bus stop, lake; bus with interior; two cars, one with interior; railway station and train; village yard with tin house, kolshi, football; balcony. Camera presets: `third`, `ariyan`, `seat`, `carYou`, `platform`, `yard`, `flat`, and `mix` for camera flights | Yes; add new places as new zones far along x |
| `draw2d.js` | 2D drawings: study desk, book, khata, pen in hand, clock, Earth and Moon lit from one side, fan, swing, icons | Yes; add to it |
| `parts\sNN_pMM.js` | One file per part: `meta` (scene, label, title, `screen` = the On-screen text for the script, `first`/`last` for the navy fade), the narration segments, and the draw function | No; write new ones |
| `render.py` | `info` (part lengths), `stills <part> [t ...]` (check frames), `clip <part...>` or `clip all`, `parallel [n] [part...]` (several fresh `clip` processes at once; from `class6\science\class6-ch09-alo-1\` on), `join` (concat `-c copy`, video.srt, parts-list.md), `script` (rewrites the scene section of script.md from the parts), `phone <part:t ...>` (frames shrunk to phone size, tiled into out\phone.png), `chunks` (pieces to send) | Yes |
| `render-all.bat` (from `class6\science\class6-ch09-alo-1\` on) | One click: `.venv` setup, `render.py parallel`, `join`, `chunks`, commit, push, pull request. Set the branch name and title inside it | Yes; change the branch and title |

To regenerate any finished video without the agent, use `make_video.py` (or `make_video.bat`) in the project root: `make_video.bat <video folder> [--parts ...] [--scenes ...] [--changed]`; every option is in `README.md`, "Regenerating a video without the agent". From 2026-12-12 Claude does not render: a video approved as images goes into `render-queue.txt`, and `make_video.bat --queue` renders every video listed there (SKILL.md, "The stages"). It drives the video's own `render.py`.

How to use these files (narration only in the parts, segment indices, rendering without running out of memory, sending in 30 MB pieces): `rules/09-build-and-render.md` and `rules/10-checks-and-delivery.md` in the skill.

## Chapter index found so far (class six science)

| Chapter | Name | PDF pages |
|---|---|---|
| 1 | বৈজ্ঞানিক প্রক্রিয়া ও পরিমাপ | 6 to 15 |
| 9 | আলোর ঘটনা | 78 to 86 |
| 10 | গতি | 87 to 97 |
| 11 | বল ও সরল যন্ত্র | starts at 98 |

### Chapter 1, বৈজ্ঞানিক প্রক্রিয়া ও পরিমাপ (PDF pages 6 to 15, printed 1 to 10; PDF = printed + 5)

Brief: `class6\science\class6-ch01-biggan-1\brief.md` (every lesson, figure, activity, equation and নমুনা প্রশ্ন). The PDF was read on the home PC with PyMuPDF installed into a scratch folder (`pip install --target`), since the Read tool has no poppler there either.

| Lessons | Content | Figures and activities |
|---|---|---|
| পাঠ ১ | What science is; observation, experiment, reasoning; বিজ্ঞানমনস্ক দৃষ্টিভঙ্গি | Flowchart of the 8 steps of the scientific method |
| পাঠ ২-৩ | পরীক্ষণ; অনুমিত সিদ্ধান্ত; one চলক changed, all else the same | Experiment: two seedlings, with and without water, 7 steps |
| পাঠ ৪-৫ | Why exact measurement; a standard (একক); number + unit | Tasks: list 10 events; a rope measured by forearm (16 and 17 হাত); the classroom measured by foot |
| পাঠ ৬-৭ | রাশি; 7 fundamental units; derived units; MKS, FPS, CGS, SI; metre, kilogram, second; unit tables | None |
| পাঠ ৮-৯ | Measuring length, mass, time | চিত্র ১.১ (eye over a ruler), ১.২ (coin stack), balance with marbles, ১.৩ (sundial) |
| পাঠ ১০-১২ and temperature | Area, volume, liquids; kelvin, Celsius, Fahrenheit | চিত্র ১.৪ (measuring cylinder), ১.৫, ১.৬ (thermometer) |

Notes for this chapter:

- Three videos (my decision, 2026-12-03): (1) পাঠ ১-৫, (2) পাঠ ৬-৯, (3) পাঠ ১০-১২ and temperature. The time per পাঠ was set first (rule in `01-textbook.md`).
- Video 1 (বিজ্ঞান, পরীক্ষণ ও পরিমাপের একক) is finished in `class6\science\class6-ch01-biggan-1\`: 35 parts, 11 min 15 s, 1,061 words, style set ক; rendered 2026-12-03 after every part was approved as images, then again at my measured reading pace (rule 02). Changes from the book (approved): the seedling experiment became a sugar experiment (cold or warm water, 7 steps, flowchart lit at the side); the measuring-by-foot task was left out; no time values are shown (students send theirs in the comments); the hook says only শরবত; the spoon works without a hand. Its places are in `zones1.js`: `K1` dining room and table (glasses that fill to 200 ml, sugar that dissolves, tea cup, measuring jug, ice, gamcha, syrup, tailor's tape), `K2` school verandah (wall magazine, rope, metre stick, bell, clock), `K3` a classroom laid out like a real one, `ST1` a stick whose shadow follows the Sun over Dhaka; its 2D helpers (flowchart, mini flowchart, stopwatch, time bars, steam, rain) in `h1.js`. Table cameras are level with a shifted frame (`level: true`, world3d.js `setCam`). `render.py sheet` draws the review images. Start video 2 from this folder, in style set খ.
- Video 2 (একক পদ্ধতি এবং দৈর্ঘ্য, ভর ও সময়ের পরিমাপ) is finished in `class6\science\class6-ch01-biggan-2\`: 30 parts, 12 min 7 s at the slower pace (0.65 s a word + 1.3 s), 934 words, the first video in style set খ (styles at the end of its `index.html`, 2D helpers in `h2.js`). New things in `zones1b.js`: door frame with height marks and a two-sided tape (inches and cm), a 5 mm thick ruler on paper (fig 1.1), 5 taka coins (12-sided, 2.0 mm) beside an upright ruler (fig 1.2), an equal-arm balance with a 100 g weight and 5 g marbles, a 1 kg weight, a tablet box, `K4` a small museum (the kilogram standard under two glass covers, the metre bar), and a kilometre post beside the highway. The whole village yard now takes shadows. Start video 3 (পাঠ ১০-১২ and temperature) from this folder, in style set ক.
- Video 3 (ক্ষেত্রফল, আয়তন ও তাপমাত্রার পরিমাপ, পাঠ ১০-১২ and temperature, the last of chapter 1) is finished in `class6\science\class6-ch01-biggan-3\`: 33 parts, 14 min 9 s, 1,087 words, style set ক (2D helpers in `h3.js`); every part approved as images first, rendered 2026-12-04. New things in `zones1c.js`: `K5` a study room in a city flat (table, maths books, 15 ghost tables, a 1 m square on the floor, a 1 m cube), `K6` a school science bench (100 ml and 250 ml measuring cylinders with true marks, tall jars and a pouring stream, a wide and a narrow glass, brick and brick piece on a thread, a 12 cc stone, a bolt, a geometry box, a 1 cm cube, a 1 litre bottle), `K7` a city roof with a 1000 litre tank, and a brick stack in the village yard; in `zones1d.js`: `K8` a living room with a TV (weather news) and a radio, the clinical thermometer (94-108 °F, 35-42 °C, mercury in its own band), `K9` an armpit in a half-sleeve shirt (no head, the frame stays below the shoulders), and a 50 cc stone for the kitchen jug. The water level while something is lowered in is computed (`sinkLevel`, `jugLevel`). Start chapter 2 from this folder.
- The book's experiment needs plants, which may not be drawn; chapters 2 to 5 are mostly about plants and animals, so that rule will need your decision before them.

### Chapter 9, আলোর ঘটনা: lessons and figures

| Lesson | Content | Figures and activities |
|---|---|---|
| পাঠ ১-২: আলো কীভাবে চলে | Light is energy; about 3 lakh km per second; travels in straight lines; আলোকরশ্মি | চিত্র ৯.১: three cards with holes and a candle, seen from the side on a table |
| পাঠ ৩: আমরা কীভাবে দেখি | We see an object when light from it reaches the eye; উজ্জ্বল and অনুজ্জ্বল বস্তু; black objects absorb light | চিত্র ৯.২: bulb, cricket ball, eye. চিত্র ৯.৩: shoebox with a pebble and two holes |
| পাঠ ৪-৫: আলোর প্রতিফলন ও শোষণ | প্রতিফলন, শোষণ, আপতন; নিয়মিত and বিক্ষিপ্ত (ব্যাপ্ত) প্রতিফলন; smoother surfaces reflect more | চিত্র ৯.৪ (ক, খ): torch on a smooth and a rough surface. Activity: torch on mirror, wood, paper, steel plate, plastic plate |
| পাঠ ৬-৭: দর্পণে আলোর প্রতিফলনের নিয়ম | Ball thrown at a wall; অভিলম্ব, আপতন কোণ, প্রতিফলন কোণ; আপতন কোণ = প্রতিফলন কোণ | চিত্র ৯.৫: ball bouncing off a wall. চিত্র ৯.৬: torch on a mirror on the floor. চিত্র ৯.৭: angle diagram |
| পাঠ ৮: দর্পণে সৃষ্ট প্রতিবিম্ব | Image is the same size, the same distance behind the mirror, and laterally inverted | চিত্র ৯.৮: glass sheet with two candles |
| পাঠ ৯-১০: কিছু আলোকীয় ঘটনা | How a plane mirror forms an image (points O, I, mirror MM′); periscope with two mirrors at 45° | চিত্র ৯.৯: image formation. চিত্র ৯.১০: periscope |

Notes for this chapter:

- Several textbook figures show a person (৯.১, ৯.৩, ৯.৬). Keep the arrangement of the figure but replace the person with a single eye or a hand, as the visual rules require.
- The chapter does not cover atoms, electrons, waves, transparency, shadows, or the Sun-to-Earth travel time. Video 1 included these; they are outside the textbook.
- Video 1 (আলো কী ও কীভাবে চলে, পাঠ ১-২) was built twice on the home PC. The first build (nine long scenes) is the old scene files in `science-video-template\`; its video was delivered. The second build, in small parts, is `class6\science\class6-ch09-alo\` (31 parts, 9 min 31 s, 2D only: SVG drawings with `science-video-template\core.js`, no three.js). Only 20 of its 31 parts were rendered: the render stopped at `s06_p04` on a 30-second screenshot timeout, so its joined video ends after `s06_p03`. Its own commands are in `class6\science\class6-ch09-alo\out\delivery-note.md` (`gen.py`, `render.py`, `deliver.py`). It is older than the motion videos and does not follow the later rules (3D, text size, hands), so do not use it as a reference build.
- Two videos (my decision, 2026-11-28; the plan of 2026-11-26 had three: পাঠ ১-৩, ৪-৭, ৮-১০). (1) পাঠ ১-৩, আলো কীভাবে চলে ও আমরা কীভাবে দেখি, is finished in `class6\science\class6-ch09-alo-1\`: 32 parts, 9 min 29 s, 1,030 words, all 3D (2026-12-01: 6 parts re-worded without the book or the hook and re-rendered); plan and delivery note in that folder. It replaces the two older builds above. (2) পাঠ ৪-১০, আলোর প্রতিফলন, দর্পণ ও প্রতিবিম্ব, is built in `class6\science\class6-ch09-alo-2\` (brief, plan approved 2026-11-28, 35 parts, 11 min 29 s, 1,277 words; first rendered 2026-11-28; on 2026-12-01 the narration of 10 parts stopped citing the book and saying "হুক", and they were re-rendered). Its new places are in `zones9b.js` to `zones9h.js` (floor-mirror room for চিত্র ৯.৬, table in a room corner for ৯.৪ and the five surfaces, wall and taped tennis ball, village hand mirror, city flat facing a glass building, dressing table whose mirror shows a true reflected copy of the room, glass and candles for ৯.৮, village pond with the house reflected, sea and submarine, ambulance with mirror writing and a wing-mirror view, shoe-box periscope) and its 2D diagrams in `diag9.js` (case 1, ৯.৯, ৯.১০); `render.py p360` is the 360p check. The open raised hand (`mesh_open.js`, `make_open.py`) was chosen beside the user's photo. Start the next video from this folder.

### Chapter 10, গতি: lessons and figures (printed pages 82 to 92)

| Lesson | Content | Figures and activities |
|---|---|---|
| পাঠ ১: স্থিতি ও গতি | An object that does not change position with time relative to the observer is at rest (স্থিতি); one that does is in motion (গতি). Anusheh at a bus stand; Ariyan at a railway station | চিত্র ১০.১: buildings and a street, at rest. চিত্র ১০.২: bus, cars, rickshaw, cycle in motion. Two activities with a pen held in the hand |
| পাঠ ২: স্থিতি ও গতি আপেক্ষিক | The same object is at rest for one observer and in motion for another; nothing is in absolute rest or motion; প্রসঙ্গ-কাঠামো; the Earth itself turns | No figure. Activity: three friends and a cycle on a field |
| পাঠ ৩-৪: নানা প্রকার গতি, চলন গতি | Five kinds of motion; চলন গতি: every point moves the same distance the same way; সরল রৈখিক গতি and বক্রগতি | চিত্র ১০.৩: a box AC pushed to BD. চিত্র ১০.৪: a box sliding down a slope. চিত্র ১০.৫: a curved path. Activities: a brick pushed on a table; walking straight and zigzag |
| পাঠ ৫: ঘূর্ণনগতি | Every point moves on a circle round a centre | চিত্র ১০.৬: ceiling fan with points ক, খ, গ. চিত্র ১০.৭: going round a bamboo pole |
| পাঠ ৬: ঘূর্ণন চলন গতি বা জটিলগতি | A cycle wheel turns and moves forward at once; rolling ball, drill | Activity: watch a cycle wheel |
| পাঠ ৭: পর্যাবৃত্ত গতি | The same path repeated after equal times: clock hand, four-lap race, fan | চিত্র ১০.৮: clock and fan. Activity: bouncing a football |
| পাঠ ৮: দোলন বা স্পন্দন গতি | Periodic motion to both sides of one position | চিত্র ১০.৯: ruler on a table edge. চিত্র ১০.১০: stone on a thread |
| পাঠ ৯: দূরত্ব ও সরণ | Anila: 10 m south then 4 m north, distance 14 m, displacement 6 m. Mrs Rashida: 7 km and 5 km back, 12 km and 2 km | চিত্র ১০.১১ and ১০.১২ |
| পাঠ ১০: দ্রুতি ও বেগ | দ্রুতি = দূরত্ব ÷ সময় (Robin 1600 m in 20 min = 80 m/min; Shahin 2000 m in 40 min = 50 m/min; car 60 m in 3 s = 20 m/s); বেগ is speed in a stated direction (15 m in 10 s = 1.5 m/s north) | No figure |
| পাঠ ১১: ত্বরণ, মন্দন | Motorcycle 20 to 45 m/s in 5 s, ত্বরণ 5 m/s²; মন্দন is negative ত্বরণ | No figure |
| পাঠ ১২: অতিরিক্ত গতি ও জীবনের ঝুঁকি | Speeding causes accidents; obey speed limits | No figure. Group activity on causes of accidents |

Notes for this chapter:

- Three videos: (1) পাঠ ১-২, (2) পাঠ ৩-৮, (3) পাঠ ৯-১২, which ends the chapter (my decision, 2026-11-24). In video 3, one solved example per idea; the book's নমুনা প্রশ্ন get hints only, no answers, so students think for themselves. It is built in `class6\science\class6-ch10-goti-3\` (30 parts, 9 min 18 s (2026-12-01: narration no longer cites the book; changed parts re-rendered)); its new 3D places and shared helpers (hint card, displacement arrow, bend, highway) are in `zones3.js`, called by hooks in `world3d.js`. Start the next video from this folder. Render in foreground batches of a few clips: a long background render was stopped when memory ran low.
- Video 1 (স্থিতি ও গতি কী) is finished in `class6\science\class6-ch10-goti-1\`: 32 parts, 9 min 29 s, 1,075 words (2026-12-01: narration no longer cites the book; changed parts re-rendered), every open question approved. On 2026-11-18 the chip and the small labels were enlarged after I found them unreadable on my phone, and every part was re-rendered.
- Video 2 (নানা প্রকার গতি, পাঠ ৩-৮) is built in `class6\science\class6-ch10-goti-2\` (34 parts, 9 min 45 s, 1,055 words (2026-12-01: narration no longer cites the book; changed parts re-rendered)). Its `world3d.js` adds a 3D lab at x 1700 (wooden floor, wall, three tables; brick, ruler that bends in the clamped-beam shape, book with a pebble on a thread, carton, 27° wooden slope with a sliding carton, footballs, workbench with a block and a drill, khata on a desk; cameras in `W3.labCam`), a table clock and a mark on each fan blade in the room, and four zones: your study room in a city flat at x 1200 (fan, pendulum clock, table with drawer), a classroom at x 1300, a school field at x 1500 (earth, 200 m track, bamboo pole), and a cycle rim for the village yard. Its `draw2d.js` adds a carton, plank floor, hands (pushing, flat, finger, grip), fan seen from below, table clock, ruler, pebble, brick, football, rim, drill and pendulum clock; `stage.js` adds `path3`, `dot3` and `trap`. Start video 3 from this folder. Its plan (`plan.md`: 9 scenes, 34 parts, about 10 minutes) was approved on 2026-11-18 with these changes from the book: the friends walking straight and zigzag are labelled eyes with a trail on the floor; in চিত্র ১০.৭ the person going round the bamboo pole is a labelled eye "তুমি" and a hand on the pole, with a circle on the ground; the cycle wheel activity uses an old cycle rim rolled with a stick (চাকা চালানো) and a car wheel, and the narration said the book uses a cycle (since 2026-12-01 it says only that a moving cycle wheel goes the same way); the four-lap race runner is a labelled marker "প্রতিযোগী", shown from outside first and then from your eyes at the corner of the field; scene 5 is about 2:00 (eight figures) and the other scenes are a little shorter.
- Most figures show a person or trees. Keep the arrangement but replace the person with a hand or an eye, and trees with a lamp post (the book itself lists the lamp post as a thing at rest).
- The cycle activity of পাঠ ২ is done with a car instead (approved): two friends in the car, one standing by the road, each shown only as a labelled eye. A cycle was rejected because its rider would have to be drawn. For the same reason the rickshaw example of পাঠ ২ (frame of reference: your house) is shown with a car (approved); the narration said the book uses a rickshaw (since 2026-12-01: "রিকশা হলেও ব্যাপারটা একই"). In চিত্র ১০.২ only the bus and cars are shown; its rickshaw and cycle are left out (approved).
- Street, bus and car scenes are 3D (three.js, `science-video-template\lib\three.min.js`), under the usual SVG and caption layers.

### Chapter 11, বল ও সরল যন্ত্র (PDF pages 98 to 107, printed 93 to 102)

- Two videos: (1) পাঠ ১-৩ in `class6\science\class6-ch11-bol-1\`, (2) পাঠ ৪-১২ in `class6\science\class6-ch11-bol-2\` (first planned as three videos on 2026-11-25; I merged videos 2 and 3 on 2026-11-27 because the lever had started in video 1). Plans: `plan.md` in each folder.
- A skull may be shown (2026-11-25: it is not a living being); in video 3 the jaw, foot and arm are shown as bones.
- Every force and machine is explained simply in the same order: who applies it, where and in which direction (arrow proportional to the force), what happens, where it is used.
- The book numbers two figures ১১.১৫ (screwdrivers; human body).
- Video 1 (বল ও সরল যন্ত্র কী) is finished in `class6\science\class6-ch11-bol-1\`: 35 parts, 9 min 45 s, 1,122 words (2026-12-01: narration no longer cites the book; changed parts re-rendered); first render 2026-11-26, then 23 parts re-rendered after my notes and ৭খ again on 2026-11-27. New files: `zones11.js` to `zones11e.js` (rod and stones, room set with door, switch and chair, tubewell, cart, marbles, bat, microbus, rubber, tools and well, can, shil-pata, mouse, ruler) and, in `science-video-template\hand\`, `hands3d.js` with `mesh_<pose>.js` (the 3D hands). The rod of চিত্র ১১.৩ is called "শক্ত দণ্ড" and rests on a small rounded stone as in the book. On 2026-11-27 the scissors (৬ঘ), the microbus hands (৪ক-৪খ) and the marbles (৩খ) were redone and 10 parts re-rendered for the caption digit ১.
- Video 2 (লিভার, হেলানো তল, কপিকল ও মানবদেহ, পাঠ ৪-১২) is finished in `class6\science\class6-ch11-bol-2\`: 39 parts, 12 min 34 s, 1,464 words (2026-12-01: narration no longer cites the book; changed parts re-rendered. 2026-12-02: the lever rule shown in both of the book's forms, term by term with numbers, and scene 2 in the quantity colours: new parts ২ঘ to ২ছ, new file `zones11q.js`), delivered 2026-11-27. New files: `zones11f.js` (plank lever), `zones11g.js` (workshop, জাঁতি, হাতুড়ি, ঢেঁকি, shop নিক্তি), `zones11h.js` (truck, ramp and drum, bridge and stairs, jack screw, flag pole, movable pulley, wheel and axle, screwdrivers), `zones11i.js` (bottle opener, door knob, ruler and coins, and the 2D bones: skull with jaw, foot, arm); `hands3d.js` gained `mirror` and `toward`. Its `index.html` takes the digit ১ from the 700 font file for weights 400 and 600, which draw it in a looped form. Start chapter 12 from a copy of this folder.

## Class seven science (from 2026-12-05; ages 12 to 13)

Chapter index (from the সূচিপত্র, PDF page 5; PDF = printed + 5 checked for chapter 1):

| Chapter | Name | Printed pages |
|---|---|---|
| 1 | নিম্নশ্রেণির জীব | 1 to 9 |
| 2 | উদ্ভিদ ও প্রাণীর কোষীয় সংগঠন | 10 to 21 |
| 3 | উদ্ভিদের বাহ্যিক বৈশিষ্ট্য | 22 to 31 |
| 4 | শ্বসন | 32 to 40 |
| 5 | পরিপাকতন্ত্র এবং রক্ত সংবহনতন্ত্র | 41 to 54 |
| 6 | পদার্থের গঠন | 55 to 65 |
| 7 | শক্তির ব্যবহার | 66 to 79 |
| 8 | শব্দের কথা | 80 to 89 |
| 9 | তাপ ও তাপমাত্রা | 90 to 100 |
| 10 | বিদ্যুৎ ও চুম্বকের ঘটনা | 101 to 111 |
| 11 | পারিপার্শ্বিক পরিবর্তন ও বিভিন্ন ঘটনা | 112 to 122 |
| 12 | সৌরজগৎ ও আমাদের পৃথিবী | 123 to 134 |
| 13 | প্রাকৃতিক পরিবেশ এবং দূষণ | 135 to 145 |
| 14 | জলবায়ু পরিবর্তন | 146 to 160 |

### Chapter 1, নিম্নশ্রেণির জীব (PDF pages 6 to 14, printed 1 to 9)

- Only পাঠ ১-৭ are made into video; পাঠ ৮-৯ (স্বাস্থ্যঝুঁকি সৃষ্টিতে অণুজীবের ভূমিকা) and পাঠ ১০ (প্রতিরোধ ও প্রতিকার) are left out (my decision, 2026-12-05).
- Microorganisms are shown as coloured pictures, and of a plant only the needed part (rule in `04-what-is-drawn.md`, 2026-12-05).
- Brief: `class7\science\class7-ch01-onujib-1\brief.md`. Two videos (my decision, 2026-12-05): (1) পাঠ ১-৪, (2) পাঠ ৫-৭; the class 6 pace.
- Video 1 (অণুজীব জগৎ, ভাইরাস ও ব্যাকটেরিয়া, পাঠ ১-৪) is finished in `class7\science\class7-ch01-onujib-1\`: 29 parts, 13 min 28 s, 1,016 words, style set খ; every part approved as images, rendered 2026-12-05. Its places are in `zones71.js` (x 11000 on): `M1` kitchen with a bowl of milk that sets into দই overnight (clock, window and bulb follow the hour), `M2` school lab (microscope, slide, dropper, pond-water bottle), `M3` city flat with a clay pot of দই, `M4` village ডোবা with jute bundles and a fibre rack, `M5` medicine shelf (antibiotic boxes, polio and smallpox vials), `M6` display table (stale rice, rotten and canker tomatoes, a paddy leaf with টুংরো, okra and papaya leaves healthy and curled, mouldy bread, khata), `M7` studio with a 3D bacteriophage in a picture frame; its coloured 2D microbe pictures (four bacteria shapes, virus shapes, spirogyra, amoeba, cells, the three-kingdom chart) in `micro71.js`. No hands. Start video 2 from this folder, in style set ক (done: video 2 below).
- Video 2 (ছত্রাক, শৈবাল, অ্যামিবা ও এন্টামিবা, পাঠ ৫-৭, the last of chapter 1) is finished in `class7\science\class7-ch01-onujib-2\`: 31 parts, 14 min 36 s, 1,051 words, style set ক; every part approved as images, rendered 2026-12-06. Its places are in `zones72.js`: `N1` (x 12000) a rainy-season room (rain on the window, damp patch, almirah, leather sandals and wet bread in a clear box that grow mould day by day, a শ্রাবণ calendar, a study table with the নিজে করো things), `N2` (x 12100) a 6.2 m table of examples (stale rice, rotten orange, wallet, dung cake, penicillin, yeast, dough that rises, mushrooms in a basket and on a straw bag, blighted potato, jute stick, split sugarcane, clothes, comb, cap, sandal, spray bottle and leaf, tea leaves with red rust) and a cane মোড়া, plus an ice-cream cup in `M3`, algae over the `M4` pond and a fish-feed sack; its 2D pictures (amoeba of চিত্র ১.৬ with labels, entamoeba of চিত্র ১.৭, cyst, the four steps of চিত্র ১.৮, bread mould, red and brown algae) in `micro72.js`, set ক helpers in `h72.js`. The lab microscope in its `zones71.js` was rebuilt after my photo and a labelled diagram (2026-12-06): white body, C-shaped arm, eye, eyepiece, tube, objective, slide, condenser and mirror on one straight axis, the whole limb tilted 17°. No hands. Start chapter 2 from this folder, in style set খ.

## Class eight science (from 2026-12-08)

Chapters (from the সূচিপত্র, PDF page 5; PDF = printed + 5, checked for chapters 1 and 6): 1 প্রাণিজগতের শ্রেণিবিন্যাস (1-12), 2 জীবের বৃদ্ধি ও বংশগতি (13-23), 3 ব্যাপন, অভিস্রবণ ও প্রস্বেদন (24-33), 4 উদ্ভিদের বংশ বৃদ্ধি (34-44), 5 সমন্বয় ও নিঃসরণ (45-54), 6 পরমাণুর গঠন (55-64), 7 পৃথিবী ও মহাকর্ষ (65-74), 8 রাসায়নিক বিক্রিয়া (75-88), 9 বর্তনী ও চলবিদ্যুৎ (89-97), 10 অম্ল, ক্ষারক ও লবণ (98-107), 11 আলো (108-118), 12 মহাকাশ ও উপগ্রহ (119-128), 13 খাদ্য ও পুষ্টি (129-146), 14 পরিবেশ এবং বাস্তুতন্ত্র (147-156). Chapters 1-5 and 13-14 are full of animals, plants and the body; chapter 6 was chosen first because it has no animal or person (my decision, 2026-12-08).

### Chapter 5, সমন্বয় ও নিঃসরণ (PDF pages 50 to 59, printed 45 to 54)

- Brief: `class8\science\class8-ch05-somonnoy-1\brief.md`. Three videos (my decision, 2026-12-12): (1) পাঠ ১-৩ উদ্ভিদে সমন্বয়, (2) পাঠ ৪-৭ স্নায়ুতন্ত্র ও মস্তিষ্ক, (3) পাঠ ৮-১২ মেরুরজ্জু, প্রতিবর্ত ও রেচনতন্ত্র; about 13 minutes each.
- Video 1 (উদ্ভিদে সমন্বয় ও হরমোন, পাঠ ১-৩) is finished in `class8\science\class8-ch05-somonnoy-1\`: 25 parts, 12 min 13 s, 916 words, style set খ; every part approved as images, rendered 2026-12-12 (8.4 min on 5 workers). Its plant toolkit (`PL85`: stems as tapered tubes, leaf blades joined at the end of their stalks, pots, the money plant whose tips lean to the light by a computed angle) is in `zones851.js` with the hook room; its other places in `zones851b.js` (`Q85B`): a studio table with the five life-cycle stages, a twig and the gibberellin vials (x 15100), Darwin's dark box with a lamp (15200), a city kitchen with bananas that ripen (15300), the চিত্র ৫.১ lab by a grill window with the bottle, cork and seedling and a computed pour to the bottle's shoulder (15400), a dark room lit through a gap (15500), and in the village yard a mango tree whose crown comes in from the right edge, a bean trellis, a nursery and a banana stall; the chickpea glass of নিজে করো stands on the hook room's study table. 2D helpers in `bio851.js`. No hands. The village house's tin roof now rises to a ridge (`world3d.js`). Start video 2 (পাঠ ৪-৭) from this folder, in style set ক.
- Decisions of 2026-12-12 (the drawing rules are in `04-what-is-drawn.md`): চিত্র ৫.১ shows only the stem tip with a few leaves above the cork and the roots in the bottle; the neuron, the flow chart and the excretory system (৫.২, ৫.৩, ৫.৭) are coloured textbook-style pictures; চিত্র ৫.৪ is a pink, deeply folded brain with no skull, as in a photograph, and চিত্র ৫.৫ a glowing model on a dark ground by its parts only (brain, spinal cord in a see-through backbone, nerve pairs, one arm's nerves to a see-through hand), with a light that runs hand → brain → hand (video 2) and hand → cord → hand (video 3) (my notes of 2026-12-12; at first the brain was in a skull on a lab bench); in চিত্র ৫.৬ the mosquito is replaced by the pin or the hot hurricane-lamp chimney, a 3D hand jerking back; the limewater and mirror activities show the breath coming in from outside the frame.

### Chapter 6, পরমাণুর গঠন (PDF pages 60 to 69, printed 55 to 64)

- Brief and plan: `class8\science\class8-ch06-poromanu-1\brief.md`, `plan.md`. Two videos (my decision, 2026-12-08): (1) পাঠ ১-৮, (2) পাঠ ৯-১৩.
- Decisions of 2026-12-08: চিত্র ৬.৩ shows only the needed part of the plant (pot soil, stem base, one leaf, syringe and meter); চিত্র ৬.৪ keeps the strawberry; Rutherford's gold-foil experiment, which the book does not describe, may be shown where it fits.
- Video 1 (পরমাণুর গঠন, পারমাণবিক সংখ্যা ও আইসোটোপ, পাঠ ১-৮) is finished in `class8\science\class8-ch06-poromanu-1\`: 31 parts, 14 min 9 s, 1,085 words, style set খ; every part approved as images, rendered 2026-12-08 (7.6 min on 5 workers). Its places are in `zones81.js` (`Q8`, x 13000 on): village room with a কলসি that pours on a computed parabola, a city glass and salt shaker in `M3`, a studio for the 3D atom, a balance bench (protons, neutrons, electrons, protium and deuterium as models), a dim gold-foil lab with a round screen and 64 computed alpha tracks, a school field from above, a hospital tray, the চিত্র ৬.৩ bench (pot, stem, one leaf, syringe, probe and meter), strawberries, a museum fossil femur, a study table with paper, pencil and bowls of ছোলা, মটর and মসুর, and a চুলা with coal; its 2D atom pictures (particles with signs, nuclei, shells, key box, water drop to molecule to atom, case cards, Rutherford hyperbolas) in `atom81.js`. No hands. Start video 2 (পাঠ ৯-১৩) from this folder, in style set ক.
- Video 2 (ইলেকট্রন বিন্যাস ও আয়ন, পাঠ ৯-১৩, the last of chapter 6) is finished in `class8\science\class8-ch06-poromanu-2\`: 28 parts, 13 min 33 s, 1,032 words, style set ক; every part approved as images, rendered 2026-12-11 offline on the home PC (9.2 min on 5 workers), and again 2026-12-12 after my notes (hook only NaF and its two questions; electron places as white dots that fill with electrons; O and H on the water molecule; the nucleus opens to count protons in ৬ক and ৬খ). Hook: toothpaste with সোডিয়াম ফ্লোরাইড (NaF); a three-step ladder (সপ্তম শ্রেণি → অধ্যায়ের শুরু → আজ) links it to earlier learning; why atoms join (to fill the last shell and become stable) is asked in the hook and answered in ৪গ and ৬গ. Its places are in `zones82.js` (`Q82`): `B1` (x 14000) a city-flat bathroom with a toothpaste tube on a glass shelf, `B2` (x 14100) a navy studio with a three-shell 3D atom (seats, 18 electrons), a khata with the 18-element table and a Na lentil sheet on video 1's study table (a phone with its battery page is built but left out of every part: the battery taught nothing, 2026-12-11); its 2D pictures (atoms with shells and ion signs, the ladder, case cards, equations, the 18-element table, water and salt) in `atom82.js`. Ions: ক্যাটায়ন light pink, অ্যানায়ন light blue. No hands. Start chapter 7 from this folder, in style set খ.

### Chapter 7, পৃথিবী ও মহাকর্ষ (PDF pages 70 to 79, printed 65 to 74)

- Brief: `class8\science\class8-ch07-mohakorsho-1\brief.md`. Two videos (my decision, 2026-12-12): (1) পাঠ ১-৩, (2) পাঠ ৪-৮. No person, tree trunk or astronaut is drawn: Newton is a mango tree's crown from the frame's edge and a falling mango, Nuha a stone and a paper falling from a city roof, the lift's people a spring balance with a 1 kg weight, the astronaut a cabin with a floating water ball; Kabir and Nuha are named only. No hands.
- Video 1 (মহাকর্ষ, অভিকর্ষ ও অভিকর্ষজ ত্বরণ, পাঠ ১-৩) is approved as images, ready to render, in `class8\science\class8-ch07-mohakorsho-1\`: 27 parts, 14 min 8 s, 1,090 words, style set ক (2026-12-12). Its places, shared with video 2, are in `zones87.js` (`Q87`): the village yard's tossed ball (`TOSS87`) and rain into a bucket, with the city's street hidden and far tin-roof houses on the horizon while the camera is in the yard; a city roof at x 17000 (stone and paper drop, water tank and pipe), a grocery shop at 17100 (spring balance, rice packet, দাঁড়িপাল্লা, dough, milk tin), a glass mall lift at 17200, a spacecraft cabin at 17300, the Moon at 17400, a study table for the drop of নিজে করো at 17500 and a Bandarban hilltop at 17600; 2D helpers (title card, formula panels, Earth cut, force arrows) in `grav87.js`.
- Video 2 (ভর, ওজন ও ওজনহীনতা, পাঠ ৪-৮, the last of chapter 7) is approved as images, ready to render, in `class8\science\class8-ch07-mohakorsho-2\`: 28 parts, 12 min 47 s, 989 words, style set খ (2026-12-12). The lift reads 9.8, 11.0, 8.6 and 0 N (a = 1.2 m/s²); a 2D spring balance (`sbal2D`) is in `grav87b.js`. Start chapter 8 from this folder, in style set ক.

## Rules for every video

The rules (textbook, episode structure, physics, what may be drawn, hands, camera and observer, screen style, 2D diagrams, building and rendering, checks and delivery) and the stages of the work are kept in one place, the `science-video` skill, and imported here. Each rule file ends with its own "Lessons (do not repeat)" table of what went wrong and the rule that came from it. Change a rule only in its file (see "Changing a rule" in `SKILL.md`), never by copying it into this one.

@.claude/skills/science-video/SKILL.md
@.claude/skills/science-video/rules/01-textbook.md
@.claude/skills/science-video/rules/02-episode-and-narration.md
@.claude/skills/science-video/rules/03-physics.md
@.claude/skills/science-video/rules/04-what-is-drawn.md
@.claude/skills/science-video/rules/05-hands.md
@.claude/skills/science-video/rules/06-camera-and-observer.md
@.claude/skills/science-video/rules/07-screen-style.md
@.claude/skills/science-video/rules/08-diagrams-2d.md
@.claude/skills/science-video/rules/09-build-and-render.md
@.claude/skills/science-video/rules/10-checks-and-delivery.md
