---
name: science-video
description: Use for any work on the Bangla science videos for classes 6-10 (NCTB): reading a textbook chapter, the brief, splitting a chapter into videos, the plan, the script, building parts in three.js and SVG as still images, checking frames, preparing approved videos for the render queue, the delivery note, or changing a rule after feedback. It gives the stages of the work, the approval points, and which rule file to read at each stage.
---

# Bangla science video series: how we work

Version 5 (2026-12-12): Claude prepares batches of videos as approved still images, and I render them myself with `make_video.bat --queue` ("The stages"). Version 4 (2026-11-28): the rules of `science-video-instructions.md` (version 3) and the lessons tables of `CLAUDE.md` were split by topic into this skill. Nothing was dropped; every rule keeps its date and the reason it was made.

## Where things are

| What | Where |
|---|---|
| How we work (this file): the stages, the approval points, how to change a rule | `SKILL.md` |
| The rules, one topic per file, each with its own "Lessons (do not repeat)" table | `rules/01-textbook.md` to `rules/10-checks-and-delivery.md` (list below) |
| Blank forms for the brief, the plan, the delivery note and a new video's details | `templates/` |
| A single file of all rules, to paste into a chat outside this project, or a zip to upload as a claude.ai skill | `bundle.py` (see the end of this file) |
| Project facts: computers and paths, the reference build and its commands, the chapter tables, what each video folder holds | `CLAUDE.md` and `README.md` in the project root |
| Online copy, readable and editable from any computer | Claude Doc "বিজ্ঞান ভিডিও সিরিজ: নির্দেশনা ও CLAUDE.md": https://claude.ai/artifact/SbedAWR74MootFgSQL74QL. One tab per file: `CLAUDE.md`, this `SKILL.md`, and one sub-tab per rule file |

| Rule file | Topic |
|---|---|
| `rules/01-textbook.md` | Figures into motion, staying inside the textbook, splitting a chapter, changes from the book |
| `rules/02-episode-and-narration.md` | The fixed 9-scene structure, title format, narration, teaching checks |
| `rules/03-physics.md` | Angles, motion, forces, light, space, scale, paths; every number calculated |
| `rules/04-what-is-drawn.md` | No living creatures or trees; realistic objects; labels show what they say |
| `rules/05-hands.md` | When a hand is drawn and how: 3D meshes, poses, mirrored hands, tools without hands |
| `rules/06-camera-and-observer.md` | Side views, 3D, observer's eyes, vehicle interiors, keeping moving things in view |
| `rules/07-screen-style.md` | 1920x1080, colours, chip, 40 px minimum, caption bar, cards |
| `rules/08-diagrams-2d.md` | 2D diagram parts: formulas term by term, scene and diagram on one clock |
| `rules/09-build-and-render.md` | Small parts, segment timing, zone files, rendering without running out of memory |
| `rules/10-checks-and-delivery.md` | The checks every video, the checklist, what to deliver, 30 MB pieces |

In this project `CLAUDE.md` imports this file and every rule file, so they are already in context; read a rule file again only when it is not.

## The stages

Never skip a stage marked **wait**: it ends with something sent to me, and the next stage starts only after my approval.

Claude prepares, I render (my rule, 2026-12-12: "you can prepare more pictures at the same time, and we review. After that we can prepare multiple video without using the Claude. So the main purpose of using Claude is to prepare the still video and the concept how we build the lesson for every chapter"). Claude's work is the lesson and the pictures: the brief, the split, the plan, the script, and every part built and checked as still images. Claude does not render the video. Once I approve a video's images, it goes into `render-queue.txt`, and I render every video in the queue myself with `make_video.bat --queue`, without Claude.

Claude works on a batch: several videos at once, a whole chapter or more than one chapter, as many as I ask for. Each stage is done for every video of the batch before it is sent, and everything of one stage comes to me in one message (all the briefs, then all the plans, then all the image sheets). I approve a video, or ask for changes to it, one by one; an approved video moves on without waiting for the others.

### 0. Start of a session

- Check which computer you are on and use only its paths (table in `CLAUDE.md`).
- Pull `main`, then work on a branch with a pull request, so the two computers never edit the same file at once. One branch for the whole batch.
- Read the Claude Doc for edits I made there, and bring them into the files before anything else.

### 1. Read the chapters, then the briefs (**wait**)

Rules: `01-textbook.md`. Form: `templates/brief.md`. How to read the scanned PDF on each computer: `CLAUDE.md`, "Project setup".

For every chapter of the batch: read the textbook chapter for this class and topic (search the web, or use the pages I attach). List what it covers, with its figures and activities. Tell me if the topic belongs to a different class or chapter than I wrote. Then give me a brief of what the textbook has, before any plan: for each lesson of the topic, its main points and definitions in the book's own terms, its figures, activities, worked examples with their numbers, the exercise questions that belong to it, and any mistake or mismatch in the book. Keep it short, only what the book says, with page numbers and none of our own ideas. Read the whole chapter from the PDF, including the exercise pages, and build the table of figures and activities from what you actually see.

For each new chapter, also propose its timeline by পাঠ and how it is split into videos (`01-textbook.md`, "Splitting a chapter into videos"). Send all the briefs and splits of the batch together.

### 2. The plans (**wait**)

Rules: `01` to `08`. Form: `templates/plan.md`.

After the briefs, send me a one-page plan for every video of the batch, together, and wait for my approval of each. A plan contains:

- the hook and the three learning points;
- the style set (ক or খ), alternating from the video before it in the series;
- the scenes and their parts, one line each;
- the table of textbook figures and activities and where each is animated;
- the physics that will be calculated (which laws, which values);
- the home experiment and the next-video teaser;
- every change from the textbook (a person replaced by an eye, a cycle by a closed vehicle, an object left out), for approval;
- anything beyond the textbook that you propose, marked clearly;
- your questions.

Before sending them, check each against "Teaching checks" in `02-episode-and-narration.md`.

### 3. The scripts

Rules: `02-episode-and-narration.md`. For each approved plan, write the full script. The narration lives only in the part files; `render.py script` writes the scene section of `script.md` from them.

### 4. Build every part as images (**wait** until I give final approval of each video)

Rules: `03` to `09`. Start each video from a copy of the latest finished 3D video folder (`CLAUDE.md`, "Reference build"); videos of one batch may share new zone files when they use the same places. Build every part of every video of the batch, and render only still images, never video (`render.py stills`, `render.py sheet`: the key frames of each part, tiled per scene). Before sending, do the checks of stage 5 on the images. Send me the sheets of all the videos together, each named by its video and scene; I say what to change; change it and send the changed sheets again; repeat until I give final approval of each video (my rule, 2026-12-03: "surute sudhu image gulo baniye amake dekhabe ... final approve hole video banabe").

### 5. Checks on the images

Rules: `10-checks-and-delivery.md`, checks 1 to 3 and the checklist. Stills of every part, a frame near the end of every part, a close look at every labelled object, the phone-size sheet, all from still images, before the sheets are sent.

### 6. Ready to render (Claude, for each approved video)

Rules: `09` and `10`. Form: `templates/delivery-note.md`. When I approve a video's images:

- run `render.py script` so `script.md` follows the parts, and write the delivery note (`out\delivery-note.md`: calculations, changes from the book, what was checked; its render details are filled in after my render);
- write the video's line in `CLAUDE.md` and `README.md` ("approved as images, ready to render");
- run `make_video.bat <video folder> --changed --dry-run` to see that the video is found and its parts are listed;
- add the video folder to `render-queue.txt`, one line per video;
- commit, push and update the pull request. Claude stops here: no clip is rendered.

### 7. Render, join and check (me, without Claude)

`make_video.bat --queue` (README, "Regenerating a video without the agent") renders every video in `render-queue.txt` one after another: every part, the join, the 30 MB pieces in `out\send\`, the 2560x1440 upload copy and `out\ends.jpg`, a sheet of one frame near the end of every part (check 4 in `10`). A finished video's line is taken out of the queue. I look at `ends.jpg`, watch the video, and bring my notes to Claude.

### 8. After my notes (**wait**)

Claude changes only the affected parts, renders their stills again and sends them; after my approval it puts the video back into `render-queue.txt`, and I run `make_video.bat --queue --changed`, which renders only the changed parts and joins again. Then record what was learned (below), so the same mistake is not made in the next video.

## Changing a rule

The rules are meant to grow. When I correct something, or a check finds a problem that a rule would have prevented:

1. Find the one rule file whose topic it is (table above). A rule lives in exactly one file: never copy it into another file or into `CLAUDE.md`; point to it instead.
2. Write the rule in that file's main section, in plain words, with the date and my reason in brackets, as the other rules are written ("(my rule, 2026-11-26: a hand on a tool did not look properly held)"). Keep my own words when I gave them.
3. Add a row to that file's "Lessons (do not repeat)" table: what was wrong (with the video and part, for example "chapter 11, ৬ঘ"), and the rule for every video.
4. If the rule needs a new check, add it to the checklist in `10-checks-and-delivery.md`.
5. A new topic that fits no file gets a new file `rules/11-<topic>.md`: add it to the table above, to the import list at the end of `CLAUDE.md`, to the order in `bundle.py`, and as a new sub-tab in the Claude Doc.
6. A project fact (a path, a folder, what a video contains, a chapter table) is not a rule: it goes in `CLAUDE.md` or `README.md`.
7. Make the same change in the Claude Doc tab of that file, commit on the branch, and say in the pull request which rules changed.
8. Run `python -X utf8 .claude\skills\science-video\bundle.py check` before committing: it confirms that `CLAUDE.md` imports every rule file and that every rule file is in the bundle order.

## Outside this project

- `python -X utf8 .claude\skills\science-video\bundle.py md <file>` writes this file, every rule file and the "This video" form into one Markdown file, to paste into a new chat with the textbook pages and `science-video-template.zip` attached.
- `python -X utf8 .claude\skills\science-video\bundle.py zip <file>` packs the skill folder into a zip that can be uploaded as a custom skill in claude.ai.
