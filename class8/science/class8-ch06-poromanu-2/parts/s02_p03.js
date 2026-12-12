/* ২গ: শক্তিস্তর. The orbits are also called energy levels: an orbit is a path, a level is a fixed value of energy. The rings lift
   apart and the camera goes from above to the side, so the three rings stand one above another like steps. */
part('s02_p03', { scene: 2, label: '২গ', last: true, title: "কক্ষপথ, শক্তিস্তর",
  screen: "3D মডেল উপর থেকে: তিনটি সবুজ বলয়, পথের মতো, তাতে ইলেকট্রন (২, ৮, ১) আর বাকি জায়গায় সাদা বিন্দু। টার্ম কার্ড \"শক্তিস্তর / Energy level\"। ক্যামেরা পাশে নামে, বলয়গুলো একটু করে উঠে সিঁড়ির ধাপের মতো তিনটি স্তর হয়; পাশে লেবেল: কক্ষপথ = পথ; শক্তিস্তর = শক্তির নির্দিষ্ট মান।" }, [
  { c: "উপর থেকে দেখলে কক্ষপথগুলো একেকটা পথের মতো।" },
  { c: "কক্ষপথকে শক্তিস্তরও বলা হয়।" },
  { c: "কক্ষপথ হলো একটা পথ, আর শক্তিস্তর হলো শক্তির একটা নির্দিষ্ট মান। প্রতিটি কক্ষপথের ইলেকট্রনের শক্তি নির্দিষ্ট।" },
  { c: "তাই পাশ থেকে ভাবলে স্তরগুলো সিঁড়ির ধাপের মতো। সাধারণ কথায় দুটো দিয়েই কক্ষপথ বোঝায়।" }
], function (t, S) {
  const side = t < S.A(2) ? 0 : ease(S.P(2, 0.1, 0.8)), lev = t < S.A(3) ? 0 : ease(S.P(3, 0, 0.5));
  W3.frame({ cam: CV82.at(0.4 - 0.3 * side, 1.4 - 1.25 * side, 2.3, 40), v82: { at: { sym: '', shells: [2, 8, 1], rings: 3, seats: [1, 1, 1], lev, ph: t * 0.3 } } });
  let u = '';
  if (t < S.A(2)) u += labK(1350, 200, 'কক্ষপথ: একটা পথ', 'g', S.P(0, 0.2, 0.35), 48);
  if (t >= S.A(1)) u += termCardW('শক্তিস্তর', 'Energy level', S.P(1, 0, 0.12), 1 - (t >= S.A(2) ? S.P(2, 0.5, 0.6) : 0), 960, 860, 0.8);
  if (t >= S.A(2)) { u += labK(1450, 260, 'শক্তিস্তর: শক্তির নির্দিষ্ট মান', 'y', S.P(2, 0.5, 0.65), 46); }
  if (t >= S.A(3)) ['১ম স্তর', '২য় স্তর', '৩য় স্তর'].forEach((n, i) => u += labK(1500, 650 - i * 130 * lev, n, 'g', S.P(3, 0.3 + i * 0.1, 0.4 + i * 0.1), 44));
  u += scaleNoteK(40, 140, 1);
  return { gl: true, ui: u };
});
