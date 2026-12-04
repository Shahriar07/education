/* ৬ঘ: the thermometer in the armpit for 1 minute; the mercury follows T(s) = 98 − 3 e^(−s/15) (97.95 °F at 60 s). Then it comes out
   (no hand: like the spoon of video 1, tools are shown on their own) and turns level before the eye; zoom in on the reading: about 98 °F */
part('s06_p04', { scene: 6, label: '৬ঘ', last: true, title: "বগলে এক মিনিট: প্রায় ৯৮ °ফা",
  screen: "বুকের পাশ আর হাফহাতা জামায় বাহু, কোনাকুনি দৃশ্য (মাথা ফ্রেমের বাইরে)। থার্মোমিটার বগলে, বাহু চেপে রাখা; কোণে স্টপওয়াচ ০০:০০ থেকে ০১:০০। থার্মোমিটার বেরিয়ে এসে আড়াআড়ি ঘুরে চোখের সামনে; ক্যামেরা সাথে সাথে ঘুরে পাশে, পারদের মাথায় জুম ইন: প্রায় ৯৮ °ফা (লাল)।" }, [
  { c: "জ্বর মাপতে থার্মোমিটারের পারদের দিকটা বগলের নিচে রাখো, হাত চেপে রাখো। জিহ্বার নিচে রেখেও মাপা যায়।" },
  { c: "এক মিনিট অপেক্ষা করো। এ সময় শরীরের তাপে পারদ এগোতে থাকে।" },
  { c: "এবার বের করে আড়াআড়ি ধরো। পারদের মাথা কোন দাগে?", d: 6.0 },
  { c: "প্রায় আটানব্বই ডিগ্রি ফারেনহাইট।" }
], function (t, S) {
  const sec = t < S.A(1) ? 0 : 60 * S.P(1, 0.05, 0.95), T = thT(sec);
  /* out: 0..1 during sentence 3: slides out along its stem 9 cm, then flies to a level place in front of the chest */
  const out = t < S.A(2) ? 0 : S.P(2, 0.0, 0.55);
  const k1 = ease(cl(out / 0.4)), k2 = ease(cl((out - 0.4) / 0.6));
  const b0 = K9.BULB, d0 = K9.DIR, b1 = b0.map((v, i) => v + d0[i] * 0.09);
  const b2 = [K9.X + 0.0, K9.Y + 0.12, 0.2], d2 = [1, 0, 0];
  const at = b1.map((v, i) => b0[i] + (v - b0[i]) * k1 + (b2[i] - v) * k2), dir = d0.map((v, i) => v + (d2[i] - v) * k2);
  const roll = -0.4 * k2;
  const view = { pos: [K9.X + 0.39, K9.Y + 0.11, 0.325], look: [K9.X + 0.17, K9.Y + 0.11, 0.04], fov: 40, level: true };   // from the sleeve's hem down: no shoulder top, no elbow   // the top of the picture stays below the shoulders
  const side = { pos: [K9.X + thX(98), K9.Y + 0.12 + 0.02, 0.2 + 0.07], look: [K9.X + thX(98), K9.Y + 0.12, 0.2], fov: 30, near: 0.005 };
  const cam = t < S.A(2) ? view : W3.mix(view, side, ease(S.P(2, 0.35, 0.9)));
  const P = W3.frame({ cam, v3: { body: true, th: { at, dir, roll, T } } });
  let s = '', u = '';
  if (t < S.A(2) + 1) u += phoneWatch(1660, 330, sec, false, S.P(0, 0.6, 0.75) * (1 - S.P(2, 0, 0.12)));
  if (t < S.A(1)) { const [x, y] = P(...K9.BULB); u += labQ(x - 250, y + 170, 'বগলের নিচে', Q3.temp, S.P(0, 0.2, 0.35), 50); }
  if (t >= S.A(3) - 0.5) { const [x, y] = P(K9.X + thX(98), K9.Y + 0.12, 0.2), o = S.P(3, 0.05, 0.2);
    s += `<line x1="${F(x)}" y1="${F(y - 120)}" x2="${F(x)}" y2="${F(y - 30)}" stroke="${Q3.temp}" stroke-width="8" stroke-linecap="round" opacity="${o.toFixed(2)}"/>`;
    u += labQ(x, y - 180, 'প্রায় ৯৮ °ফা', Q3.temp, o, 60); }
  return { gl: true, svg: s, ui: u };
});
