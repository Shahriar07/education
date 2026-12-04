# 6. Camera, viewing angle and what an observer sees

Read at: stage 2 (the plan picks the views), stage 4 (placing every camera), stage 5 (checking frames).

## Viewing angle

- Show experiments and set-ups from the side, at eye level, the way the textbook figure shows them. Example of what went wrong in video 1: the three-cards-and-candle experiment was shown from above, which made the cards, the candle and the table hard to recognise.
- Do not use a top view for objects that students know from the side (candle, table, card, glass, bottle).
- If something cannot be seen from the side (for example a card sliding sideways), use a slightly raised three-quarter view that still shows the objects' familiar shapes. Use a top view only when the textbook figure itself is a top view.
- 3D is always preferred (my rule, 2026-11-18): it helps students see the content. Everything with real objects or places is built in 3D: experiments, activities, textbook figures that show objects (a box, a slope, a fan, a ruler, a pebble on a thread), rooms, yards and streets. Keep the textbook figure's arrangement and viewing angle by putting the 3D camera at that angle (a side view at eye level is a 3D camera at eye level); when depth helps, as with a swing, use a slightly raised three-quarter view. Only diagrams (paths, arrows, number lines), term cards, title, recap and question cards, and space scenes stay 2D.
- Things whose motion needs depth to be understood (a swing, anything moving towards or away from us) are shown in 3D from a raised three-quarter view, not as a flat side view.
- The camera moves in every 3D part, and each move shows something the narration is saying (my rule, 2026-12-04: the videos turn the book's 2D pictures into 3D, so the student should see the topic from several sides). Moves to use: a pan left to right or right to left (along a row of books, across several cylinders), side to top and top to side (a table is a thin line from the side and a surface from above: area; back to the side to show height: volume), an orbit at an angle round an object (all three sides of a brick), zoom in to a reading or a mark, and zoom out again so the student never loses the whole set-up. Every move is a smooth flight, upright things stay upright, and the plan names the move of every part.
- After choosing a camera spot, look at a frame and move the camera if a nearby object blocks the view.
- Upright things stay upright: when the camera looks down on a table or into a room, keep it level and shift the frame instead (`level: true` in a camera, world3d.js `setCam`), so a glass, a wall or a door does not lean (my correction, 2026-12-03: "bampasher glass ta ektu ba dike kat hoye ache. etake soja korte hobe").
- Inside a room, film from the middle of the back wall towards the thing shown, so the walls are seen whole; a camera in a corner shows wall edges cutting across the frame and empty gaps that explain nothing (my correction, 2026-11-28).

## Showing what an observer sees (every video, approved 2026-11-17)

- When the narration says what someone sees, the camera is that person's eyes: on the ground at the bus stop for a friend standing there, inside the vehicle at the seat for "তুমি", standing by the road. Never show it from a third place.
- Things that are at rest for that observer keep their place in the picture; things that move for that observer move across it. The picture itself must prove the statement in the caption.
- Before the first eye view, show one short part from outside (third person, raised three-quarter view) with each person as a labelled eye, so it is clear who is where. Nothing is called স্থির or গতিশীল in that part.
- Move between views with a continuous camera flight into the observer's eyes, not a cut. While looking through someone's eyes, show "কে দেখছে: <name>" at the top right and hide that person's own marker.
- Textbook names may be kept as the student's friends in the narration ("তোমার বন্ধু আরিয়ান"), but they are never drawn: a labelled eye shows where each one is. If a textbook activity needs a person to be drawn (for example a cycle rider), redo it with a closed vehicle, after approval.

- The same holds for an eye in a figure: when the narration says "look from straight above" or "look from the side", the camera flies to that eye's place and shows what that eye sees, so the student sees the right and the wrong reading for themselves (my request, 2026-12-03, for fig 1.1). A close-up a few centimetres from the object needs a near plane of about 1 cm (`near: 0.01` in the camera); when looking straight down, set `up` so the picture is not turned.

## Inside vehicles and closed spaces

- Inside a vehicle, its fixed parts (window frame, seat in front) must be visible and pinned as স্থির; seats line up with the windows as in a real bus.
- Glass has a visible tint and a highlight, every window has a frame; keep the camera far enough from the glass to see a frame, a seat and the outside at once. Check the inside against the outside: same window count and spacing, seats facing forward, one seat row per window.
- Inside a closed space (a car cabin), add a soft light; use contrasting colours for seats, door panel and pillars.

## Keeping moving things in view

- A moving thing must stay in view for the whole sentence about it. Look along the road, not across it, or time the vehicle so it is mid-picture during its sentence.
- After any narration change, check a frame near the end of every changed part.

## Lessons (do not repeat)

| What was wrong | Rule for every video |
|---|---|
| (Chapter 1, 2026-12-04) 3D parts mostly held one camera spot, so a book figure in 3D still looked much like the flat page. | Every 3D part has a planned camera move tied to the narration (pan, side to top, orbit, zoom in and out). |
| (Video 1) The experiment was shown from above. | Side view, as in the textbook figure. |
| (Motion video) Both views of "who sees what" were filmed from across the road. | The camera is the observer's eyes; show who is where from outside first. |
| (Motion video) Inside the bus the window could not be seen: the glass was almost invisible and the camera was too close to it. Seats faced backwards and did not match the windows. | Glass has a visible tint and a highlight, every window has a frame; keep the camera far enough from the glass to see a frame, a seat and the outside at once. Check the inside against the outside: same window count and spacing, seats facing forward, one seat row per window. |
| (Motion video) Inside a closed space (car cabin) everything was dark. | Add a soft light inside the cabin; use contrasting colours for seats, door panel and pillars. |
| (Motion video) From a balcony looking straight down, the bus and car crossed the picture in about a second. | A moving thing must stay in view for the whole sentence about it. Look along the road, not across it, or time the vehicle so it is mid-picture during its sentence. |
| (Motion video) A lamp post stood right in front of the balcony camera. | After choosing a camera spot, look at a frame and move the camera if a nearby object blocks the view. |
| (Motion video) When narration was added, a part got longer and the bus drove off the screen before the end. | After any narration change, check a frame near the end of every changed part. |
| (Motion video) A flat side view of the village swing was hard to read, and I asked for 3D from a raised angle (2026-11-18). | Things whose motion needs depth to be understood are shown in 3D from a raised three-quarter view, not as a flat side view. |
| (Chapter 1 video 2, ৬ক, ৬খ) The two eyes of fig 1.1 were only drawn; the student never saw what each eye sees (2026-12-03). | When the narration names an eye's view, the camera goes to that eye. |
| (Chapter 1 video 1, ১ক) The camera looked down at the table, so the glass at the left of the frame leaned to the left (2026-12-03). | Keep the camera level and shift the frame (`level: true`); upright things stay upright. |
| (Chapter 9 video 2, ৩ঘ) A room filmed from a corner showed wall edges and empty gaps at the side (2026-11-28). | Film a room from the middle of the back, so its walls are seen whole. |
