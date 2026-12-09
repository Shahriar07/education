/* ৪গ: the same size, and left and right exchanged. A raised open right hand in front of the mirror: you see its back, with
   the thumb on the left; the mirror shows its palm with the thumb on the same side, so it looks like a left hand. The
   clock's numbers read backwards. The hand is the photo-fitted 3D hand (open pose); its image is the same hand reflected in
   the plane of the glass (hands3d.js mirror). */
part('s04_p03', { scene: 4, label: '৪গ', last: true, title: "সমান আকার, পার্শ্ব পরিবর্তন",
  screen: "একই আয়না। প্রথমে ঘড়ি আর তার প্রতিবিম্ব, \"সমান আকৃতি\"। তারপর আয়নার সামনে একটা খোলা ডান হাত ওঠে (তুমি দেখো হাতের পিঠ); আয়নায় হাতের তালু, বুড়ো আঙুল উল্টো দিকে, দেখতে বাঁ হাতের মতো। লেবেল: তোমার ডান হাত, আয়নায়: বাঁ হাতের মতো। আয়নায় ঘড়ির সংখ্যা উল্টো। শব্দ-কার্ড: পার্শ্ব পরিবর্তন।" }, [
  { c: "প্রতিবিম্ব আকারেও ঠিক বস্তুর সমান। তুমি দাঁড়ালে তোমার প্রতিবিম্বও তোমার সমান।" },
  { c: "এবার আয়নার সামনে ডান হাতটা তোলো। আয়নার হাতের বুড়ো আঙুল উল্টো দিকে, দেখতে যেন বাঁ হাত!", d: 8.0 },
  { c: "ঘড়ির সংখ্যাগুলোও উল্টো দেখায়। ডান আর বাঁ দিক জায়গা বদল করে। একে বলে পার্শ্ব পরিবর্তন।", d: 8.2 }
], function (t, S) {
  const up = ease(S.P(1, 0.05, 0.35)), at = [MR.X + 0.17, 1.02 + 0.2 * up, 0.3];
  const hands = t >= S.A(1) ? [{ n: 'open', at, y: [0, 1, 0], z: [0, 0, 1] }, { n: 'open', at, y: [0, 1, 0], z: [0, 0, 1], mirror: { p: [MR.X, 0, 0], n: [0, 0, 1] } }] : [];
  const P = W3.frame({ cam: C9E.eye(), t, sunK: 0, dim: 0.3, mr: { clockZ: 0.2 }, hands });
  let s = '', u = '';
  if (t < S.A(1)) { const [x, y] = P(MR.X + MR.CLOCK.x, MR.TOP + 0.24, 0.2), [x2, y2] = P(MR.X + MR.CLOCK.x, MR.TOP + 0.24, -0.2); u += lab(x + 90, y - 20, 'ঘড়ি', 'name', S.P(0, 0.1, 0.25)); u += lab(x2, y2 - 40, 'প্রতিবিম্ব: সমান', 'name', S.P(0, 0.3, 0.45)); }
  if (t >= S.A(1)) { const [x, y] = P(at[0], at[1] + 0.13, at[2]), [x2, y2] = P(at[0], at[1] + 0.13, -at[2]);
    u += lab(x - 300, y + 260, 'তোমার ডান হাত', 'name', S.P(1, 0.35, 0.5)); u += lab(x2 + 160, y2 - 150, 'আয়নায়: বাঁ হাতের মতো', 'move', S.P(1, 0.6, 0.75)); }
  u += termCard('পার্শ্ব পরিবর্তন', 'Lateral inversion', S.P(2, 0.6, 0.72), 1, 1480, 760, 0.75);
  return { gl: true, svg: s, ui: u };
});
