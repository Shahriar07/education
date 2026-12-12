/* ৮খ: after 2-3 days: roots down, shoots up; the glass laid on its side; two more days: they turn again; the question for comments */
part('s08_p02', { scene: 8, label: '৮খ', last: true, title: "কয়েক দিন পর",
  screen: "বাক্স উঠে যায়; গ্লাসের ভেতরে ছোলার সাদা মূল বেঁকেছে নিচের দিকে, ফিকে হলুদ-সবুজ কাণ্ড উপরের দিকে; লাল তীর \"মূল: নিচে\", সবুজ তীর \"কাণ্ড: উপরে\"। ক্যামেরা গ্লাসের চারপাশে ঘোরে। তারপর গ্লাসটা কাত হয়ে শুয়ে পড়ে; দিনের গণনা; মূলের আগা আবার নিচের দিকে ঘোরে, কাণ্ড উপরে। শেষে প্রশ্ন-কার্ড \"কেন এমন হলো? উত্তরটা কমেন্টে লিখে জানাও\"।" }, [
  { c: "দুই-তিন দিন পর ঢাকনা তোলো। মূল বেঁকেছে নিচের দিকে, কাণ্ড উপরের দিকে।" },
  { c: "এবার গ্লাসটা কাত করে শুইয়ে রাখো। আরও দুই দিন পর কী হবে?", d: 7 },
  { c: "মূল আবার নিচের দিকে বাঁকে, কাণ্ড উপরের দিকে।" },
  { c: "কেন এমন হলো? উত্তরটা কমেন্টে লিখে জানাও।" }
], function (t, S) {
  const X = Q85.RM.X, gx = X + 1.45, gz = -1.3;
  const orb = a => ({ pos: [gx + 0.32 * Math.sin(a), 0.9, gz + 0.32 * Math.cos(a)], look: [gx - 0.02, 0.8, gz], fov: 32, level: true, near: 0.01 });
  const a = t < S.A(1) ? -0.35 + 0.6 * ease(S.P(0, 0.2, 1)) : 0.25;
  const cover = t < S.A(0) + 1.5 ? 1 - S.P(0, 0, 0.12) : 0, d1 = 0.12 + 0.88 * ease(S.P(0, 0.05, 0.45));
  const tip = t < S.A(1) ? 0 : S.P(1, 0.05, 0.3), d2 = t < S.A(2) ? 0 : ease(S.P(2, 0, 0.8));
  const P = W3.frame({ cam: orb(a), sun: Q85.SUN_RM, v85: { rm: true, plant: { turn: Math.PI, bend: 1, old: 1, grow: 1 } }, v85b: { cg: { d1, tip, d2, cover } } });
  let s = '', u = '';
  const V = V85B; if (V && V.cgSeeds && t < S.A(3)) { const sd = V.cgSeeds[1], r = sd.rootTip ? V.cgG.localToWorld(sd.rootTip.clone()) : null;
    if (r) { const [rx, ry] = P(r.x, r.y, r.z), o = t < S.A(1) ? S.P(0, 0.45, 0.6) : (t >= S.A(2) ? S.P(2, 0.75, 0.9) : 0);
      s += arrow2(rx + 70, ry - 60, rx + 70, ry + 70, o, '#FF6B5E'); u += labK(rx + 250, ry + 10, 'মূল: নিচে', 'r', o, 44);
      const [ux, uy] = P(gx, 0.755 + 0.11 + (tip > 0.5 ? -0.03 : 0), gz + 0.04); s += arrow2(ux - 200, uy + 60, ux - 200, uy - 70, o, '#7CE38B'); u += labK(ux - 380, uy - 10, 'কাণ্ড: উপরে', 'g', o, 44); } }
  if (t >= S.A(1) && t < S.A(3)) u += labK(1720, 160, 'দিন ' + BN(t < S.A(2) ? 3 : 3 + Math.min(2, 1 + Math.floor(2 * d2))), 'y', S.P(1, 0, 0.1), 50);
  if (t >= S.A(1) && t < S.A(2)) u += qcard2('আরও দুই দিন পর কী হবে?', S.P(1, 0.45, 0.6), 1, 130, 900, 56);
  if (t >= S.A(3)) u += qcard2('কেন এমন হলো? উত্তরটা কমেন্টে লিখে জানাও', S.P(3, 0.05, 0.2), 1, 130, 1300, 56);
  return { gl: true, svg: s, ui: u };
});
