/* ৫ঙ: চিত্র ৫.৭ in motion, a coloured picture with no body outline: two kidneys, blood in by the renal artery, the yellow urine down the
   ureters (dots), the bladder fills, the urethra. Labels one by one as they are named; the camera "pans" down the picture. */
part('s05_p05', { scene: 5, label: '৫ঙ', last: true, title: "বর্জ্য বের করার পথ: ছবিতে",
  screen: "চিত্র ৫.৭-এর মতো রঙিন ছবি, দেহের রেখা ছাড়া: মাঝে লাল মহাধমনী আর নীল মহাশিরা, দুই পাশে দুটি বৃক্ক (বেগুনি জ্বলে), বৃক্কীয় ধমনী ও শিরা; হলুদ ইউরেটার বেয়ে হলুদ বিন্দু নামে, মূত্রথলি ভরে ওঠে, নিচে মূত্রনালি। লেবেল একে একে; ছবি ধীরে নিচের দিকে সরে। ট্যাগ চিত্র ৫.৭।" }, [
  { c: "এবার বর্জ্য বের করার পথ দেখো। পিঠের দিকে মেরুদণ্ডের দুই পাশে দুটি বৃক্ক।" },
  { c: "রক্ত বৃক্কে ঢোকে। বৃক্ক ছাঁকনির মতো রক্ত থেকে বর্জ্য ছেঁকে নেয়।" },
  { c: "পানির সাথে তৈরি হয় হালকা হলুদ মূত্র। তা ইউরেটার বেয়ে মূত্রথলিতে জমে।" },
  { c: "মূত্রথলি ভরলে বেগ আসে, মূত্র বেরিয়ে যায় মূত্রনালি দিয়ে।" }
], function (t, S) {
  let s = bg2(), u = figTag('চিত্র ৫.৭', 1);
  const pan = t < S.A(2) ? 0 : ease(S.P(2, 0, 0.6)) * 170, x = 960, y = 560 - pan, sc = 1.15;
  const hi = { kid: t >= S.A(0) ? S.P(0, 0.5, 0.6) : 0, flow: t >= S.A(2), fill: t >= S.A(2) ? S.P(2, 0.3, 1) * 0.8 : 0 };
  s += excr853(x, y, sc, 1, hi, t);
  const L = (k, s2, key, o, dx, dy) => { const p = EXPT[k], px = x + p[0] * sc, py = y + p[1] * sc; const r = ptLab(px, py, px + dx, py + dy, s2, key, o, 42); s += r.s; u += r.u; };
  L('kid', 'বৃক্ক', 'kid', S.P(0, 0.55, 0.7), 280, -60);
  if (t >= S.A(1)) { L('art', 'বৃক্কীয় ধমনী', 'r', S.P(1, 0.05, 0.2), -560, -200); s += runDot([[x - 22 * sc, y - 300 * sc], [x - 22 * sc, y - 120 * sc], [x - 132 * sc, y - 112 * sc]], ((t - S.A(1)) * 0.4) % 1, '#d64541'); }
  if (t >= S.A(1)) u += labK(1560, 200 - pan * 0, 'ছাঁকনির মতো', 'kid', S.P(1, 0.5, 0.65), 44);
  if (t >= S.A(2)) { L('ure', 'ইউরেটার', 'y', S.P(2, 0.15, 0.3), 330, 10); L('blad', 'মূত্রথলি', 'y', S.P(2, 0.55, 0.7), -420, 0); }
  if (t >= S.A(3)) L('ureth', 'মূত্রনালি', 'w', S.P(3, 0.2, 0.35), 340, -20);
  return { svg: s, ui: u };
});
