/* ৫ঙ: step 5: water measured into both glasses, sugar in both at once, stopwatch on; the viewer guesses */
part('s05_p05', { scene: 5, label: '৫ঙ', title: "পরীক্ষা: ধাপ ৫",
  screen: "মাপের কাপ থেকে প্রতিটি গ্লাসে ২০০ মিলি পানি ঢালা (ঠান্ডা নীল লেবেল, গরম লাল লেবেল, গরমটায় ভাপ)। দুই গ্লাসে একসাথে চিনি, স্টপওয়াচ চালু। প্রশ্ন-কার্ড, ভাবার বিরতি।" }, [
  { c: "ধাপ পাঁচ, পরীক্ষা। মাপের কাপে দুশো মিলি করে পানি নিয়ে ঢালি। একটায় ঠান্ডা, একটায় গরম।" },
  { c: "একই সময়ে দুটোতে এক চামচ করে চিনি দিই, আর স্টপওয়াচ চালু করি।" },
  { c: "কোন গ্লাসে চিনি আগে মিলিয়ে যাবে? একটু ভাবো।", d: 5.5 }
], function (t, S) {
  /* pouring (sentence 1): the jug (inner radius 0.030 m, 200 ml = JUG.H200 deep) rises 0.12 m beside a glass, tips 0.95 rad
     towards it, and the glass fills to 200 ml (TW.H) while the jug empties; cold glass in 0.08..0.46 of the sentence, warm in 0.5..0.88.
     The spout is the jug's rim on the glass side: (r, H) turned by the tilt. */
  const ph = (a0, a1) => S.P(0, a0, a1), JR = 0.032, JH = 0.10, LIFT = 0.12, TILT = 0.95;
  const pc = ph(0.08, 0.46), pw = ph(0.5, 0.88);
  const fillOf = p => ease(cl((p - 0.25) / 0.5));                    // the water moves while the jug is tipped (middle half)
  const hc = TW.H * fillOf(pc), hw = TW.H * fillOf(pw);
  let jug = null, sp = null;
  if (t < S.A(1)) { const warm = pw > 0, p = warm ? pw : pc, gx = warm ? TW.XW : TW.XC, up = Math.sin(Math.PI * p);
    const tilt = TILT * cl(Math.sin(Math.PI * cl((p - 0.15) / 0.7)) * 1.2), a = -tilt;
    jug = { x: gx - 0.07, z: 0, y: LIFT * cl(up * 1.6), h: JUG.H200 * (1 - fillOf(p)), tilt: a };
    if (fillOf(p) > 0.02 && fillOf(p) < 0.98) sp = { a: [gx - 0.07 + JR * Math.cos(a) - JH * Math.sin(a), jug.y + JR * Math.sin(a) + JH * Math.cos(a), 0], b: [gx + 0.005, warm ? hw : hc, 0] }; }
  const sug = S.P(1, 0.2, 0.45), rc = t >= S.A(1) ? cl(sug * 1.3) : undefined, rw = rc;
  const k1 = twoGlasses(t, rc, rw, jug ? { jug } : {}); k1.glasses[1].h = t < S.A(1) ? hc : TW.H; k1.glasses[2].h = t < S.A(1) ? hw : TW.H;
  const P = W3.frame({ cam: C1.table(0.12), k1 });
  const L = twoLabels(P, t, 1, t >= S.A(0) + (S.A(1) - S.A(0)) * 0.6);
  let s = L.svg, u = L.ui;
  if (sp) { const [ax, ay] = kp(P, ...sp.a), [bx, by] = kp(P, ...sp.b);
    s += `<path d="M${F(ax)} ${F(ay)} Q${F(ax + 6)} ${F(ay + 20)} ${F(bx)} ${F(by)}" stroke="#a9d8ee" stroke-width="10" fill="none" stroke-linecap="round" opacity=".9"/>`; }
  u += stepTag(5, 'পরীক্ষা', 1) + flowMini([4], 4);
  if (t >= S.A(1)) u += phoneWatch(1300, 640, Math.max(0, t - (S.A(1) + 0.45 * (S.A(2) - S.A(1)))), false, 1);
  if (t >= S.A(2)) u += card('কোন গ্লাসে চিনি আগে মিলাবে?', S.P(2, 0.05, 0.2), 1, 250, 1100, 58);
  return { gl: true, svg: s, ui: u };
});
