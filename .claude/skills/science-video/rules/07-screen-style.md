# 7. Screen style: size, colours, text, cards (same in every episode)

Read at: stage 4 (building), stage 5 (the phone-size check).

- 1920x1080, 30 fps, MP4 (H.264). Font: Hind Siliguri for all Bangla text.
- Voice is recorded by me afterwards. Render the video without audio, with the full narration shown as captions at the bottom.
- Colours: navy `#0f1b3d` for explanation backgrounds, yellow `#FFC83D` as the accent and for light or energy, dark ink `#1a1a2e` for text on yellow. To tell quantities and kinds of information apart: light green `#7CE38B`, light pink `#FF8FD0`, light red `#FF6B5E`, light blue `#7FD1FF`, one per quantity, the same in the picture, the labels and the formulas (2026-12-02; the full rule is in 08-diagrams-2d.md, pattern 5). Everyday scenes use warm, natural colours.
- Persistent chip at the top left: "শ্রেণি · বিষয় · অধ্যায় নম্বর", 42 px bold, with the chapter number in its own yellow `<span class="cn">` and a clear gap after অধ্যায়.
- Text size: nothing below 40 px in the 1920x1080 frame, labels bold. Most students watch on a phone, where the frame shrinks to about a third. Before the full render, look at frames shrunk to phone size (`render.py phone`).
- Design for 360p on a phone (my rule, 2026-11-28: the videos are for Bangladeshi students, and most will watch on a phone, often at 360p or 480p on mobile data). The frame stays 1920x1080, 16:9, so it fills a phone held sideways and a strip at the top of a phone held upright. At 360p a 40 px label is only about 13 real pixels and YouTube's compression blurs thin lines, so in diagrams: letters, angle numbers and point names (O, I, M, N) at least 56 px; rays, normals and arrows at least 6 px thick; about four labels on screen at once at most. Keep important things out of the top and bottom edges of the frame, where the phone player's buttons and progress bar appear (the caption bar stays where it is).
- Text stays inside its card, panel or box, with a margin: size the box from its longest line, and check the frame where the box is fullest (my correction, 2026-12-03: "box theke ber hoye geche likha"); the lines of one card are kept in one block, so a flex layout cannot spread them apart and push the last line onto the edge (my correction, 2026-12-04, ১গ: "likha gulo box theke mone hocche baire ba ekdom kinare chole geche").
- Boxes, labels and cards never overlap one another: boxes placed side by side or one under another are spaced from their real rendered width and height (a value box with a 44 to 46 px word is about 290 to 360 px wide and 85 px tall), never from a guessed offset, and the frame where all of them are showing is checked (my correction, 2026-12-08, class 8 chapter 6, ৩ক and ৬ক: "likhagulo ekta arektar upore chole geche"). This holds for the banner too: a banner keeps clear of the chip and of the first row under it, and a list's last row keeps clear of anything under it and of the caption bar; when a new card comes in, what it would cover goes first (my correction, 2026-12-11, class 8 chapter 6 video 2, ৯খ: "likha jeno ekta arektar upore na uthe jay").
- Cards side by side in one row (the kingdoms of a chart, the cases of scene 6) are all the same size, whatever their text: give them one fixed height from the fullest card. A card is picked out by its own brightness and border, with the others dimmed; never by a second frame drawn round it (my corrections, 2026-12-05, class 7 chapter 1 video 1, ৩খ and ৩গ: "3 ta card same size hole valo hoy. last er ta ektu boro mone hocche"; "ekhane double border dewa hoyeche").
- Caption bar: dark rounded bar at the bottom centre, white text, at most two lines, one or two sentences at a time. Nothing important is drawn behind it.
- Term card: yellow rounded card with a white border, large Bangla term and smaller English term, pops in and stays about 3 seconds.
- Banner: yellow pill for segment names ("নিজে করো", "আজ যা শিখলাম", "ভেবে বলো").
- Question card: white rounded card with navy text.
- Title card: navy background with slowly rotating faint rays, three chips (class, subject, chapter), the topic in very large type with the key word in yellow, a yellow line that draws itself under the title, then three numbered cards for "আজ যা জানব".
- Numbered steps and cases use a yellow circle with a Bangla numeral. Correct and wrong results use a green tick and a red cross.
- Each scene fades in and out through navy. Parts inside a scene cut directly.
- The caption bar, chip, cards and colours stay the same in 3D and 2D parts.

## Two style sets: one set per video, alternating (my rule, 2026-12-03)

So that the videos do not always look the same, there are two style sets. Each video uses one set for everything (background and cards, term cards and banners, labels on the 3D scenes), never a mix; the next video uses the other set. The plan names the set. Chapter 1 video 1 uses set ক; the video after it uses set খ (my decision, 2026-12-03: "kono ek video te sudhu ager othoba porer set bebohar korbo").

| | Set ক (the style of every video up to chapter 11) | Set খ (light colours, from a reference I sent on 2026-12-03) |
|---|---|---|
| Background and cards | Navy `#0f1b3d`; cards and rows `#1b2b5c` with a `#33488c` border, white text 600, yellow number circles | Cream `#F6F1E6`; white panels with a soft shadow; each row or card in a quantity colour's pastel fill with a 5 px border of its mid shade, deep-shade text, and a number or icon circle in the mid shade with white text |
| Term card and banner | Yellow `#FFC83D` with a white border, navy text (as above) | Teal: fill `#DDF4F1`, border `#3FB8A8`, Bangla term `#145C54`, English term `#2A6B62`; the banner has a small icon in a `#3FB8A8` circle |
| Labels on 3D scenes | Solid pills: yellow (moving), green `#2a9d5c` (at rest), navy with a yellow border (names) | Pastel pills with a 4 px border in the mid shade, deep-shade text and a dot of the mid shade before the word |
| Chip | Navy with a yellow border, chapter number yellow | White with a `#E9B12E` border, navy text, chapter number `#6E4C00` |

Set খ shades of each quantity colour (fill, border and icon, text). Text is always the deep shade on its own fill, at a contrast of at least 4.5 (all of these are 5.4 to 9.0):

| Colour | Fill | Border, icon, arrow on a light ground | Text |
|---|---|---|---|
| Green | `#E4F5E3` | `#5DBE6C` | `#1F6B2E` |
| Blue | `#E2F1FB` | `#5AA9DE` | `#174F7A` |
| Red | `#FDE6E3` | `#F0705F` | `#9B2A1F` |
| Pink | `#FCE5F3` | `#E57DB8` | `#8E2463` |
| Yellow (accent) | `#FFF4D6` | `#E9B12E` | `#6E4C00` |
| Teal | `#DDF4F1` | `#3FB8A8` | `#145C54` |
| Violet | `#EEEAFD` | `#8C7AE6` | `#3F2E8C` |
| Orange | `#FFE9DA` | `#F2965A` | `#8A3A0E` |

When a list has several quantities of one kind (the seven fundamental quantities: দৈর্ঘ্য, ভর, সময়, তাপমাত্রা, বিদ্যুৎ প্রবাহ, আলোক ঔজ্জ্বল্য, পদার্থের পরিমাণ), each gets its own colour, the same in every list, table and formula of the video: green, pink, blue, red, teal, yellow, violet; derived quantities (area, volume) orange (my note, 2026-12-03: "sat ta bisoy sat ta color dite partam").

The parts of the atom keep one colour in every video of every class (class 7 chapter 6 পদার্থের গঠন included), so a student meets the same picture each year: প্রোটন and পারমাণবিক সংখ্যা red, নিউট্রন blue, ইলেকট্রন and its কক্ষপথ green, ভরসংখ্যা orange, নিউক্লিয়াস violet, তেজস্ক্রিয় রশ্মি yellow; the shades are the set's own (set খ table above; set ক the light colours). A + or − sign stays on the particle as in the book (my rule, 2026-12-08, class 8 chapter 6: "Color গুলো class 7 এ o মনে রেখো").

In set খ, yellow text on a light ground is always the deep `#6E4C00` (7.8:1 on white), never a mid yellow such as `#B07A00` (3.7:1), which looked faint (my correction, 2026-12-03: "holud likhagulo light backgound e jhapsha lagche").

In both sets: the caption bar stays dark; a quantity keeps its colour family (green stays green); lines and arrows drawn over a 3D picture keep the bright light colours (`#7CE38B` and the others); headings, labels and formula terms are bold (700) and sentences semi-bold (600), never 400; and a finished step is dimmed, not removed (08-diagrams-2d.md, pattern 6).

## Lessons (do not repeat)

| What was wrong | Rule for every video |
|---|---|
| (Class 8 chapter 5 video 2, ২গ) The finished parts of a definition were dimmed to 55 % in light blue on navy, and the banner touched the box; it could not be read (2026-12-12: "font ta valo vabe dekha jacche na"). | A finished piece of text is dimmed to no less than 85 % and stays bold; a box sits clear of the banner above it. |
| (Class 8 chapter 6 video 2, ৯ক, ৯খ, ৯গ) The "ভেবে বলো" banner sat on the first question row and touched the chip; the last row touched the label under it; the next-video card lay over the dimmed ladder (2026-12-11). | A banner, the chip, list rows and a new card never touch: space them from their real heights, and remove what a new card would cover. |
| (Class 8 chapter 6 video 1, ৩ক, ৬ক) The প্রোটন and ইলেকট্রন boxes under each atom were placed 300 px apart though each was about 300 to 360 px wide, so they ran over each other; in ৬ক the case card also covered them (2026-12-08). | Space boxes from their real width and height; look at the frame where all of them show. |
| (Class 7 chapter 1 video 1, ৩খ, ৩গ) In the three-kingdom chart the third card was taller (its example took two lines), and in ৩গ a second frame round the first card gave it a double border (2026-12-05). | Cards in one row have one height; a card is picked out by brightness, never by an extra frame. |
| (Chapter 1 video 2, ২খ, ৩গ) Only three of the seven fundamental quantities had a colour; the other four were plain white (2026-12-03). | Each quantity of a list gets its own colour, the same in every list of the video. |
| (Chapter 1 video 3, ১গ) The two lines of each "আজ যা জানব" card were separate flex items; the second was pushed onto the card's bottom edge (2026-12-04). | Keep a card's lines in one block, and look at the card once it is full. |
| (Chapter 1 video 2, ২গ, ৬ছ) A formula ran outside its panel and a card's words outside its card (2026-12-03). | Text stays inside its box; size the box from its longest line. |
| (Chapter 1 video 2) In set খ the chip's chapter number and the hint text were `#B07A00` on white (3.7:1) and looked faint (2026-12-03). | Yellow text on a light ground is `#6E4C00`. |
| (Motion video) On my phone the chip "অধ্যায় ১০" ran together: it was 34 px and semi-bold, the smallest text in the video, and on a phone it shrank to about 11 px. Some labels were 28 to 38 px. | No text below 40 px in the 1920x1080 frame, and bold for short labels. The chip is 42 px bold and its chapter number sits in its own yellow `<span class="cn">` with a gap after অধ্যায়. Before the full render, look at frames shrunk to phone size with `render.py phone`. |
