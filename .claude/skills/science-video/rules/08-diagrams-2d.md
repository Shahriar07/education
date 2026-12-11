# 8. 2D diagrams, formulas and worked examples

Read at: stage 2 (the plan), stage 4 (building a diagram part).

2D is only for diagrams (paths, arrows, number lines, angle diagrams), term cards, title, recap and question cards, and space scenes (see 06-camera-and-observer.md). Everything else is 3D. All screen-style rules (07) apply here too, above all the 40 px minimum.

## Patterns for diagram parts (added 2026-11-28, from the review of the 3brown1blue skill)

These ways of showing an idea were taken from the 3brown1blue Manim skill (MIT licence) and rewritten for our pipeline. They are built with our own SVG and three.js helpers (`stage.js`, `draw2d.js`), never with Manim.

1. **The picture first, the formula after.** Let the motion or the figure play for a few seconds before any formula or term appears; the formula names what the student has just watched.
2. **A formula built term by term.** A formula (দ্রুতি = দূরত্ব ÷ সময়, ত্বরণ = (৪৫ − ২০) ÷ ৫) appears one term at a time, as the narration names it. The term being talked about is bright and the rest is dimmed. Each term has the colour of the thing it measures in the picture (দূরত্ব the colour of the path, সময় the colour of the clock). Numbers count up from the motion, never typed in.
3. **The scene and its diagram side by side, on one clock.** The 3D scene on one side and its 2D diagram on the other, both computed from the same time value, so the diagram draws itself while the motion happens. Example: the torch on the mirror next to the চিত্র ৯.৭ angle diagram, with আপতন কোণ and প্রতিফলন কোণ growing together.
4. **The set-up stays on screen.** While an explanation builds step by step, the figure it explains stays in view (smaller, to one side); do not jump to an empty card in the middle of an explanation.
5. **One colour per quantity, so the student can tell things apart.** Give each quantity or kind of information its own light colour: light green `#7CE38B`, light pink `#FF8FD0`, light red `#FF6B5E`, light blue `#7FD1FF` (yellow stays the accent and light or energy, as in 07). The same colour is used for its arrow or bar in the picture, its label on the picture, and its term in every formula and card, in every part of the video, as chapter 9 video 2 did for আপতন কোণ (light blue) and প্রতিফলন কোণ (pink). In set ক, coloured text and formulas sit on a navy panel, never on a white card, where light colours do not read; in set খ, each term is its colour's deep shade on its own pastel fill with a border of its mid shade (07-screen-style.md, "Two style sets", 2026-12-03). List the colours in the plan (my rule, 2026-12-02: "amader color use korte hobe. light green, light pink, light red, light blue ... to distinguish different information to make the topic clear and attractive to the student").
6. **Dim, do not remove.** When moving on to the next step, dim what is done instead of removing it, so the student can still see where the step came from; remove it only when the scene changes.
7. **A number on screen agrees with the narration when it is spoken.** A value that counts up (an angle, a distance) reaches its final value before the narration says that value, and an angle's wedge always reaches its ray while its number is shown (my correction, 2026-11-28: in chapter 9 video 2, ৫গ, the caption said "৩০ ডিগ্রি" while the counter still showed ১৯°).

8. **A calculation is written the way students write it at school**, one step per line with the `=` signs one under another: `৬৪ ইঞ্চি = (৬৪ × ২.৫৪) সেমি`, then `= ১৬২.৬ সেমি`, then `≈ ১ মিটার ৬৩ সেমি` (my correction, 2026-12-03: "amra normally likhi 64 inch = (64 * 2.54) semi = 162.6 semi").

9. **Electrons ride in their seats.** When an orbit shows its places for electrons (the seats, 2, 8, 18), each electron sits in a seat and the seats and electrons turn together at one speed; a seat with an electron in it is not drawn. Electrons are bigger and brighter than their ring, so each one is seen at once (my request, 2026-12-12: "kokkho pother electron holder ar electron gulo eksathe move korle valo hoy. Onek somoy electron gulo kokkhopother moddhe valo kore dekha jay na"). A place for an electron is always a clear white dot on its ring, in every video and every class: the first time the dots appear, a label says "সাদা বিন্দু = ইলেকট্রনের জায়গা", and when a number of electrons is worked out (2, 8, 18), that many dots fill with green electrons (my decision, 2026-12-12: "amra dot diye place bujhatam. seta likhe rakho").

## Lessons (do not repeat)

| What was wrong | Rule for every video |
|---|---|
| (Class 8 chapter 6 video 2, ২খ–৩খ) Electrons turned at their own speed between the empty seats of their orbit, and in 3D they were small and hard to pick out on the green ring (2026-12-12). | Electrons sit in seats and turn with them; electrons are bigger and brighter than the ring. |
| (Chapter 9 video 2, ৫গ) The angle counted up while the sentence was spoken and showed ১৯° when the narration said ৩০°; the wedge did not yet reach the ray, so the angle looked different from its number. | Finish every count before the narration says its value (find the word's time from the caption timing); the wedge reaches the ray whenever the number is shown. |
| (Chapter 1 video 2, ৩ঘ) The conversion was written as loose chips (৬৪ ইঞ্চি × ২.৫৪ = ১৬২.৬ সেমি), not as students write it (2026-12-03). | Write a calculation as at school: one step per line, `=` signs aligned, the unit after the bracket. |
| (Chapter 11 video 2, ২ঘ) The lever rule was one white card with plain text; বল and বলবাহু had the same yellow, and the labels on the picture were all alike, so nothing tied a term in the formula to its thing in the picture (2026-12-02). | Each quantity gets its own light colour (green, pink, red, blue), used alike for its arrow or bar, its label and its formula term, on a navy panel. |
