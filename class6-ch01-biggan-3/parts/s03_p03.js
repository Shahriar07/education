/* ৩গ: the book's formula in both forms, the step from one to the other, and the brick's volume both ways */
part('s03_p03', { scene: 3, label: '৩গ', title: "আয়তন = ক্ষেত্রফল × উচ্চতা = দৈর্ঘ্য × প্রস্থ × উচ্চতা",
  screen: "বাঁয়ে ইট, ক্যামেরা ধীরে তার চারপাশে ঘোরে। ডানে নেভি প্যানেলে বইয়ের সূত্র পদ পদ করে: আয়তন (বেগুনি) = ক্ষেত্রফল (কমলা) × উচ্চতা (সবুজ); ক্ষেত্রফলের নিচে দৈর্ঘ্য × প্রস্থ নেমে আসে: = দৈর্ঘ্য × প্রস্থ × উচ্চতা। তারপর হিসাব লাইনে লাইনে: ২৭৬ × ৭ = ১৯৩২ ঘন সেমি; ২৪ × ১১.৫ × ৭ = ১৯৩২ ঘন সেমি; টিক।" }, [
  { c: "তাহলে আয়তন সমান ক্ষেত্রফল গুণ উচ্চতা।" },
  { c: "আর ক্ষেত্রফল হলো দৈর্ঘ্য গুণ প্রস্থ। তাই আয়তন সমান দৈর্ঘ্য গুণ প্রস্থ গুণ উচ্চতা।" },
  { c: "ইটের আয়তন দুইশো ছিয়াত্তর গুণ সাত, এক হাজার নয়শো বত্রিশ ঘন সেন্টিমিটার।" },
  { c: "চব্বিশ গুণ এগারো দশমিক পাঁচ গুণ সাত করলেও একই উত্তর।" }
], function (t, S) {
  const a = -0.7 + 1.0 * (t / S.dur);
  const c = CV3.orbit(0, -0.02, a, 0.5, 0.24, 0.035, 38), off = 0.17;          // the brick sits left of the picture: look past it to the right
  c.pos[0] += off * Math.cos(a); c.look[0] += off * Math.cos(a); c.pos[2] -= off * Math.sin(a); c.look[2] -= off * Math.sin(a);
  const P = W3.frame({ cam: c, v3: { bench: { brick: { x: 0, z: -0.02 } } } });
  let u = panelN(960, 140, 920, 790, 1);
  const d = i => (t < S.A(2) ? 1 : 0.45);
  u += eqRow(170, [[chipQ('আয়তন', Q3.vol, 54, d()), S.P(0, 0.05, 0.2)], [opQ('='), S.P(0, 0.2, 0.3)], [chipQ('ক্ষেত্রফল', Q3.area, 54, t < S.A(1) ? 1 : 0.4 * d()), S.P(0, 0.3, 0.45)], [opQ('×'), S.P(0, 0.45, 0.55)], [chipQ('উচ্চতা', Q3.len, 54, d()), S.P(0, 0.55, 0.7)]], 1, 960, 920);
  /* the area is written as length x width, under it, with a small arrow */
  if (t >= S.A(1)) { u += `<div class="abs" style="left:1240px;top:262px;color:${Q3.area};font-size:48px;font-weight:700;opacity:${S.P(1, 0.05, 0.2).toFixed(2)}">↓ দৈর্ঘ্য × প্রস্থ</div>`;
    u += eqRow(345, [[opQ('='), S.P(1, 0.5, 0.6)], [chipQ('দৈর্ঘ্য', Q3.len, 54, d()), S.P(1, 0.55, 0.65)], [opQ('×'), S.P(1, 0.65, 0.7)], [chipQ('প্রস্থ', Q3.len, 54, d()), S.P(1, 0.7, 0.8)], [opQ('×'), S.P(1, 0.8, 0.85)], [chipQ('উচ্চতা', Q3.len, 54, d()), S.P(1, 0.85, 0.95)]], 1, 960, 920); }
  if (t >= S.A(2)) u += calc(970, 470, [
    [cq('আয়তন', Q3.vol), cq('২৭৬', Q3.area) + ' × ' + cq('৭', Q3.len), S.P(2, 0.1, 0.3)],
    ['', cq('১৯৩২ ঘন সেমি', Q3.vol), S.P(2, 0.6, 0.8)],
    [cq('আয়তন', Q3.vol), cq('২৪', Q3.len) + ' × ' + cq('১১.৫', Q3.len) + ' × ' + cq('৭', Q3.len), S.P(3, 0.1, 0.3)],
    ['', cq('১৯৩২ ঘন সেমি', Q3.vol), S.P(3, 0.55, 0.75)]], 1, 52, 230);
  let s = tick(1800, 860, 32, S.P(3, 0.8, 0.95));
  return { gl: true, svg: s, ui: u };
});
