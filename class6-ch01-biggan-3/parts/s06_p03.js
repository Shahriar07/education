/* ৬গ (চিত্র ১.৬): the clinical thermometer lying on the bench; camera along its side from the bulb to the cap (reading the scale),
   zoom in on the mercury's head while it moves 95 -> 99 (warmed in a hand-warm place), then back out; then the safety card */
part('s06_p03', { scene: 6, label: '৬গ', title: "চিত্র ১.৬: ডাক্তারি থার্মোমিটার",
  screen: "টেবিলে শোয়ানো ডাক্তারি থার্মোমিটার, বইয়ের চিত্রের মতো পাশ থেকে। ক্যামেরা বাল্ব থেকে মাথা পর্যন্ত বাঁ থেকে ডানে চলে: ওপরে ৯৪–১০৮ °ফা, নিচে ৩৫–৪২ °সে (লাল লেবেল)। পারদের মাথায় জুম ইন, পারদ ৯৫ থেকে ৯৯-এর দিকে এগোয়, তীর। জুম আউট। তারপর সতর্কতা কার্ড।" }, [
  { c: "এটা ডাক্তারি থার্মোমিটার। ওপরে ফারেনহাইটে চুরানব্বই থেকে একশো আট পর্যন্ত দাগ।" },
  { c: "নিচে সেলসিয়াসে পঁয়ত্রিশ থেকে বেয়াল্লিশ।" },
  { c: "ভেতরে চকচকে পারদের সরু স্তম্ভ। তাপমাত্রা বাড়লে পারদ বেশি মানের দিকে এগোয়।" },
  { c: "সাবধান: থার্মোমিটার কাচের, ভেতরে পারদ। ভাঙলে পারদ ছোঁবে না, বড়দের জানাবে।" }
], function (t, S) {
  const T = t < S.A(2) ? 95 : 95 + 4 * ease(S.P(2, 0.3, 0.85));
  const bx = K6.X + TH_BENCH.x, by = K6.TY + 0.004, bz = K6.Z + TH_BENCH.z;
  const along = x => ({ pos: [bx + x, by + 0.03, bz + 0.055], look: [bx + x, by, bz], fov: 30, near: 0.005 });
  const whole = { pos: [bx + 0.063, by + 0.06, bz + 0.13], look: [bx + 0.063, by, bz], fov: 30, near: 0.01 };
  const head = x => ({ pos: [bx + x, by + 0.016, bz + 0.03], look: [bx + x, by, bz], fov: 30, near: 0.004 });
  let cam;
  if (t < S.A(1)) cam = W3.mix(whole, along(thX(95)), ease(S.P(0, 0.2, 0.45))), cam = t < S.A(0) + 0.45 * (S.A(1) - S.A(0)) ? cam : along(thX(95) + (thX(107) - thX(95)) * ease(S.P(0, 0.45, 1)));
  else if (t < S.A(2)) cam = along(thX(107) - (thX(107) - thX(97)) * ease(S.P(1, 0, 0.8)));
  else if (t < S.A(3)) cam = W3.mix(along(thX(97)), head(thX(T)), ease(S.P(2, 0, 0.25)));
  else cam = W3.mix(head(thX(99)), whole, ease(S.P(3, 0, 0.3)));
  const P = W3.frame({ cam, v3: { bench: {}, th: thOnBench(T) } });
  let s = '', u = figTag('চিত্র ১.৬: ডাক্তারি থার্মোমিটার', S.P(0, 0.05, 0.2) * (1 - S.P(3, 0, 0.1)));
  if (t < S.A(2)) { u += labQ(960, 300, '°ফা: ৯৪ থেকে ১০৮', Q3.temp, S.P(0, 0.3, 0.45) * (t < S.A(1) ? 1 : 0.5), 56);
    if (t >= S.A(1)) u += labQ(960, 820, '°সে: ৩৫ থেকে ৪২', Q3.temp, S.P(1, 0.1, 0.25), 56); }
  if (t >= S.A(2) && t < S.A(3)) { const [x, y] = P(bx + thX(T), by, bz); const o = S.P(2, 0.3, 0.4);
    s += `<g opacity="${o.toFixed(2)}"><line x1="${F(x - 230)}" y1="${F(y - 170)}" x2="${F(x - 230 + 200)}" y2="${F(y - 170)}" stroke="${Q3.temp}" stroke-width="10" stroke-linecap="round"/><path d="M${F(x - 10)} ${F(y - 170)} l-34 -20 v40 z" fill="${Q3.temp}"/></g>`;
    u += labQ(x - 130, y - 250, 'পারদ এগোয়', Q3.temp, o, 52); }
  if (t >= S.A(3)) u += safetyCard(['থার্মোমিটার কাচের, ভেতরে পারদ।', 'ভাঙলে পারদ ছোঁবে না, বড়দের জানাবে।', 'আগুন বা গরম পানির কাছে নেবে না।'], S.P(3, 0.2, 0.35), 150, 1300);
  return { gl: true, svg: s, ui: u };
});
