/* ৬ঙ: the balance: 100 g on the left, marbles one by one on the right; the beam comes level as the masses come equal */
part('s06_p05', { scene: 6, label: '৬ঙ', title: "দাঁড়িপাল্লা ও মার্বেল",
  screen: "টেবিলে দাঁড়িপাল্লা: বাম পাল্লায় ১০০ গ্রামের বাটখারা (লেবেল), ডান পাল্লায় মার্বেল একটি একটি করে; বাম পাল্লা নিচে, ডান পাল্লা ধীরে নামে; গোনার রিডআউট। প্রশ্ন: কয়টা মার্বেলে সমান? আন্দাজের বিরতি।" }, [
  { c: "দাঁড়িপাল্লার বাম পাল্লায় একশো গ্রামের একটা বাটখারা রাখি।" },
  { c: "ডান পাল্লায় একটা একটা করে মার্বেল দিই। পাল্লা ধীরে ধীরে নামছে।" },
  { c: "কয়টা মার্বেলে দুই পাল্লা সমান হবে? আন্দাজ করো।", d: 5.5 }
], function (t, S) {
  /* tilt: the beam turns towards the heavier pan, at most 0.22 rad; th = -0.22 (100 - 5 n) / 100, n marbles of 5.0 g */
  const n = t < S.A(1) ? 0 : Math.min(16, Math.floor(16.999 * S.P(1, 0.05, 0.9))), th = -0.22 * (100 - MARB.M * n) / 100;
  const P = W3.frame({ cam: { pos: [K1.X + BAL.X, K1.TY + 0.25, K1.Z + 0.72], look: [K1.X + BAL.X, K1.TY + 0.2, K1.Z + BAL.Z], fov: 36, level: true }, k1: {}, v2: { bal: { n, tilt: th } } });
  let u = '';
  const [lx, ly] = kp(P, BAL.X - BAL.ARM, BAL.H - BAL.DROP + 0.09, BAL.Z), [rx, ry] = kp(P, BAL.X + BAL.ARM, BAL.H - BAL.DROP - 0.02, BAL.Z);
  u += labK(lx - 60, ly + 260, '১০০ গ্রাম', 'p', S.P(0, 0.3, 0.45));
  if (t >= S.A(1)) u += readout(1380, 250, 'মার্বেল', BN(n) + 'টি', 1);
  if (t >= S.A(2)) u += card('কয়টা মার্বেলে দুই পাল্লা সমান হবে?', S.P(2, 0.05, 0.2), 1, 140, 1050, 54);
  return { gl: true, ui: u };
});
