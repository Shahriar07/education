# 3. Physics: every motion, angle and force is calculated

Read at: stage 2 (the plan lists the physics), stage 4 (building each part), stage 6 (the delivery note lists the calculations).

Every diagram and motion must be physically correct, calculated and not drawn by eye.

- **Angles:** compute them. In reflection the angle of incidence equals the angle of reflection, measured from the normal, and the normal is drawn. In refraction use Snell's law with real refractive indices (air 1.00, water 1.33, glass about 1.5).
- **Motion:** compute positions from the real equations for each frame (uniform velocity: s = vt; uniform acceleration: v = u + at, s = ut + ½at²; free fall with g = 9.8 m/s²; projectile paths as parabolas). If a speed, distance or time is shown on screen, the numbers must be consistent with each other and with the motion drawn.
- **Forces:** arrows point in the true direction, and their lengths are proportional to the magnitudes. The arrow of a hand's force starts just outside the hand, never over the fingers. Every force and machine is explained simply in the same order: who applies it, where and in which direction (arrow proportional to the force), what happens, where it is used.
- **Light and shadow:** all rays from a distant source are parallel; shadows fall on the side away from the source and in line with the rays; the lit side of any object faces the source. In a sunlit 3D scene every object casts its shadow on ground that takes shadows, all at the same angle, so it is clear the light comes from the sun (my correction, 2026-12-03: "kolshir chaya nei, saya gulo eki angel e thakle valo hoy").
- **Space scenes:** the lit half of the Earth, Moon or a planet always faces the Sun. The Sun is always drawn much larger than the Earth (really 109 times its diameter), with the note "স্কেল অনুযায়ী নয়" (my correction, 2026-12-03: "surjo ar prithibi soman hoye geche size e"). Day and night sides must be drawn and must agree with every ray in the scene.
- **Scale:** when true scale is impossible (Sun and Earth, atoms), keep directions and proportions correct where you can and put a small on-screen note: "স্কেল অনুযায়ী নয়".
- **Pouring a liquid:** in a tipped container the liquid's surface stays level (gravity), and the liquid gathers at the lower side; it spills only when it reaches the lowest point of the lip, and leaves from that very edge with a small sideways speed, then falls on a parabola (x = v₀t, y = ½gt²) into the vessel below, thinning as it speeds up. What leaves one vessel arrives in the other. Never a stream that starts in the air or a liquid that tips with its glass (my correction, 2026-12-04, ৪ক: "pani pora suru hobe uporer glass er ekdom ses theke ... pani ovikorcher tane glass er nicher pashe chole asbe"; computed in chapter 1 video 3's `pour3.js`).
- **Direction of motion:** every motion goes in its real direction (a swing hangs on two ropes from its beam and swings forward and back, not sideways along the beam).
- **Paths:** when something must move along a drawn line, draw its computed points over a rendered frame once and check that they lie on the line.
- A beam or particle that enters a set-up through an opening (a slot, a gap in a screen) is seen to pass through it: the opening is wide enough to read at once, and the camera looks into it from above and from its side, because a path drawn over the 3D picture is never hidden by a wall and so seems to go through the wall when seen from a low angle (my correction, 2026-12-08, class 8 chapter 6, ৪ক: "kona gulo faka jayga diye dhuke ber howa uchit").
- Put physical quantities in named constants and compute geometry from them (for example `n_water = 1.33`, `g = 9.8`), never as hand-picked pixel positions.
- In the delivery note, list each calculation you used (formula and values), so I can check it.

## Lessons (do not repeat)

| What was wrong | Rule for every video |
|---|---|
| (Video 1) The Moon was drawn between the Sun and the Earth while the narration said sunlight bounces off it to us. | Place the Moon above and to the right of the Earth, on the night side. Draw the Earth with a day half facing the Sun and a night half. The ray goes Sun to Moon, then Moon to the night side of the Earth, so it is clear that moonlight reaches the side where it is night. |
| (Video 1) Some diagrams were drawn by eye. | Compute angles, paths and proportions from the physics. |
| (Motion video) The village swing (৪গ) swung sideways along its beam; a swing hangs on two ropes from the beam and swings forward and back. | Every motion goes in its real direction. (Its camera rule is in 06-camera-and-observer.md.) |
| (Motion video) On the field (৪খ) the runner seemed to run off the track: the chalk lines were a lit strip and the inner line went dark on half the loop, so only the outer lines showed. | Painted ground lines use an unlit material. When something must move along a drawn line, draw its computed points over a rendered frame once and check that they lie on the line. |
| (Chapter 11) The shooting marble stopped dead after the hit. | Rolling balls keep their spin: after a hit each rolls on at v = (5/7) v_slide + (2/7) R w. |
| (Chapter 11) The শিল rolled on the পাটা. | The শিল slides forward and back, level with the পাটা; it does not roll. |
| (Chapter 1 video 3, ৪ক, ৪খ, ৫ঙ) The water tipped with the glass, and the stream started in the air above the glass and fell straight (2026-12-04). | Level surface in a tipped vessel, spill from the lowest lip point, a parabola from the lip into the vessel below (`pour3.js`). |
| (Chapter 1 video 2, ৫গ) The Sun and the Earth were drawn the same size (2026-12-03). | Draw the Sun much larger than the Earth, with "স্কেল অনুযায়ী নয়". |
| (Chapter 1 video 2, ৮ক) The stick cast a shadow but the kolshi beside it did not: only a small patch of the yard took shadows (2026-12-03). | Every sunlit object casts a shadow, all at one angle: the whole visible ground takes shadows. |
| (Class 8 chapter 6 video 1, ৪ক) The particles' paths seemed to cross the round screen's wall: its opening was only 8 cm, the camera was low, and the paths drawn over the 3D picture showed in front of the wall (2026-12-08). | Make the opening clear and look into it from above and its side, so the path visibly goes in and comes out through it. |
| (Chapter 9 video 2, ৩ঘ) Light said to come in through a window passed through the wall beside it: a small sideways tilt of the sunlight moved the rays 1.6 m over 14 m (2026-11-28). | Light shown entering through an opening must pass through it: compute where each ray crosses the wall and keep it inside the opening. |
