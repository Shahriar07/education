# 10. Checks and delivery

Read at: stage 5 (checking before the full render), stage 6 (rendering, delivery note, sending).

## Checks that must be repeated every video

These caught problems before and must be done every time:

1. Stills of every part before the full render: 2 to 4 frames per part, tiled into one sheet (`render.py stills`).
2. A close look at every sign, shop and labelled object, and at every real object by itself.
3. A phone-size sheet (`render.py phone`, 640x360 per frame) in which every word must be readable, the chip included. Then the same frames encoded as a 640x360 H.264 clip at a low bitrate (about 400 kbps, like YouTube's 360p) and looked at again: every label, angle number and thin line must still read (my rule, 2026-11-28: most students watch on a phone at 360p).
4. After joining, one frame per part taken from the joined video near the end of each part. `make_video.py` makes this sheet itself after every join (`out\ends.jpg`, five parts a row in part order), so I check it when I render without Claude; before that, Claude looks at a still near the end of every part while building (2026-12-12).

## Checklist before sending

- [ ] Every figure and activity of the topic in the textbook is animated, or its omission was approved.
- [ ] Nothing is taught that is beyond the textbook for this class, unless approved.
- [ ] Every equation, rule and definition of the chapter is shown in the book's own form and words (both forms when the book gives two), built term by term with numbers; nothing a later part uses is skipped.
- [ ] Each quantity has its own colour (light green, pink, red, blue), the same in its arrow or bar, its label and its formula term, in every part.
- [ ] The whole video uses one style set (ক or খ: background and cards, term cards and banners, 3D labels), the set named in the plan, and not the same set as the video before it.
- [ ] Every angle, path, speed and force is calculated, and on-screen numbers agree with the motion.
- [ ] Light direction, shadows and lit sides agree in every frame; day and night sides are correct in space scenes.
- [ ] Every real object looks like the real thing.
- [ ] Experiments and set-ups are shown from the side, matching the textbook figure.
- [ ] No complete living creature, face, silhouette, tree, plant or crop field appears.
- [ ] Every hand does an action that is shown, is a 3D mesh at true scale, and a person's two hands are a right hand and its mirror image.
- [ ] The video is made of separate parts of 10 to 35 seconds, and the parts list is included.
- [ ] Bangla text renders correctly, and captions do not cover anything important.
- [ ] The narration never cites the book ("বই বলে", "বইয়ের চিত্র", spoken figure or activity numbers) and never says "হুক"; an answer to the opening puzzle asks the puzzle again in full.
- [ ] Title, chip and term cards follow the fixed format.
- [ ] Every 3D part has a camera move (pan, side to top, orbit, zoom) that shows what its narration says.
- [ ] Every "who sees what" is filmed from that person's eyes, after one outside view of who is where.
- [ ] Every moving thing stays in view for its whole sentence, including near the end of each part.
- [ ] Every change from the textbook (a person moved, an object replaced or left out) is listed in the delivery note and was approved.
- [ ] Every word on screen is readable in frames shrunk to phone size (640x360), the chip included, and still readable after a low-bitrate 360p encode.
- [ ] Diagram labels are at least 56 px and their lines at least 6 px; nothing important sits at the top or bottom edge of the frame.
- [ ] Every sign, shop and labelled object shows what it says (a fruit shop shows fruit).
- [ ] All text stays inside its card, panel or box; writing on objects is not stretched.
- [ ] No box, label or card overlaps another, in the frame where they are all showing.
- [ ] Each quantity of a list (the seven fundamental quantities) has its own colour, the same in every list.
- [ ] When two counts are compared (protons and electrons), every particle counted is on screen and can be counted; every atom of a molecule picture carries its symbol.
- [ ] The hook has one example and one main question.
- [ ] Every thing placed in or on another (a straw in a glass, a sunshade over a window) is positioned from the other's measurements and checked in a close side frame.
- [ ] Dimmed text still reads (at least 85 %).

## What to deliver

Claude delivers items 1, 3 (from `render.py info`) and 5 when a video's images are approved, and puts the video into `render-queue.txt`; items 2 and 4, the pieces for sending and `ends.jpg` come from my own render with `make_video.bat --queue` (SKILL.md, stages 6 and 7; my rule, 2026-12-12).


1. The script as a doc: a details table (title, textbook reference, length, narration style, visual rule), the table of textbook figures and where each is animated, then every scene and part with an "On screen" paragraph and the Bangla narration, then recording notes and a glossary (Bangla term, English, first used in which part).
2. The full video as one MP4, and the separate clip for every part. Also an upload copy of the full video scaled to 2560x1440 (`video_1440.mp4`, scaled from the joined 1080p video): YouTube generally gives 1440p uploads a better encode, so text stays sharper when students watch at lower qualities (my rule, 2026-11-28). The clips stay 1080p.
3. The parts list (scene, part, start time, length, description, file name).
4. An `.srt` file with every caption and its timing.
5. A short note with: the physics calculations used, anything you could not verify against the textbook, and which parts you checked frame by frame (template: `templates/delivery-note.md`).

## Sending video to me

- Files over 30 MB cannot be sent to my phone or the web. When a video is bigger, run `render.py chunks` (cap 30 MB, set by me on 2026-11-17): it groups whole parts, in order, into `out\send\video_1_of_N.mp4` ... of at most 30 MB each (joined with `-c copy`, so nothing is re-encoded) plus `join-list.txt`. Send those pieces; I join them myself. Cut only between parts, never inside one.
