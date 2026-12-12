/* ৩ক: a pin prick in two places, each with the 3D hand (pad pose) that jerks back in 0.15 s: the village কাঁথা with a needle point up,
   then a city notice board with a straight pin's point out. Then স্নায়ুতাড়না, in the book's words, with its term card. */
part('s03_p01', { scene: 3, label: '৩ক', first: true, title: "আঙুলে সুই ফুটল",
  screen: "গ্রামের টেবিলে ভাঁজ করা কাঁথা, তাতে একটা সুই গাঁথা, ডগা উপরে। তোমার হাত (3D) নামে, আঙুলের ডগা সুইয়ে, লাল ঝলক, হাত ঝট করে উঠে যায়। তারপর শহরের ঘরে কর্কের নোটিশ বোর্ড, একটা কাগজে আলপিন, ডগা বাইরে; আঙুল লাগে, হাত সরে আসে। শেষে সংজ্ঞার বাক্স আর টার্ম কার্ড স্নায়ুতাড়না / Nerve impulse।" }, [
  { c: "ধরো, কাঁথার উপর একটা সুই গাঁথা রয়ে গেছে।" },
  { c: "হাত রাখতেই আঙুলে সুই ফুটল, আর হাতটা ঝট করে সরে এল।" },
  { c: "শহরে নোটিশ বোর্ডে কাগজ লাগাতে গিয়েও আঙুলে পিন ফোটে। হাত সরে আসে তখনই।" },
  { c: "স্নায়ুর ভেতর দিয়ে যে সংবাদ বা অনুভূতি প্রবাহিত হয়, তাকে বলে স্নায়ুতাড়না।" }
], function (t, S) {
  let s = '', u = '';
  const flash = (P, p, tc) => { if (t < tc - 0.05 || t > tc + 1) return ''; const [x, y] = P(...p), k = 1 - cl((t - tc) / 1);
    return `<circle cx="${F(x)}" cy="${F(y)}" r="${F(26 + 60 * (1 - k))}" fill="none" stroke="${NL('heat')}" stroke-width="9" opacity="${k.toFixed(2)}"/>`; };
  if (t < S.A(2)) {
    const n = NEEDLE853(), tc = S.A(1) + 1.6, dn = ease(cl((t - S.A(1)) / 1.6)), bk = ease(cl((t - tc) / 0.15));
    const at = [n[0] - 0.012, n[1] + 0.003 + 0.12 * (1 - dn) + 0.07 * bk, n[2] + 0.008 + 0.05 * bk];
    const hands = t >= S.A(1) - 0.3 ? [{ n: 'pad', at, y: [0, -0.55, -1], z: [0, 1, -0.5] }] : [];
    const P = W3.frame({ cam: CV853.kantha(ease(S.P(0, 0.1, 0.9))), hands, v81: { vr: { tip: 0, fill: 0 } }, v853: { kantha: true } });
    const [nx, ny] = P(...n); if (t < S.A(1) + 0.5) { const l = ptLab(nx, ny, nx + 320, ny - 160, 'সুইয়ের ডগা', 'w', S.P(0, 0.4, 0.55), 44); s += l.s; u += l.u; }
    s += flash(P, n, tc);
    if (t > tc) u += labK(1340, 300, 'হাত সরে এল', 'p', cl((t - tc) / 0.4), 46);
    u += labK(300, 200, 'গ্রাম', 'w', 1, 44);
    return { gl: true, svg: s, ui: u };
  }
  if (t < S.A(3)) {
    const b = BPIN853(), tc = S.A(2) + 3.0, dn = ease(cl((t - S.A(2) - 1.2) / 1.8)), bk = ease(cl((t - tc) / 0.15));
    const at = [b[0] + 0.002, b[1] - 0.004, b[2] + 0.006 + 0.1 * (1 - dn) + 0.08 * bk];
    const hands = [{ n: 'pad', at, y: [0.1, 1, -0.2], z: [0, -0.2, 1] }];
    const P = W3.frame({ cam: CV853.board(ease(S.P(2, 0, 0.5))), hands, v81: { dt: { paper: 'none', grains: [] } }, v853: { board: true } });
    s += flash(P, b, tc); if (t < tc) { const [px, py] = P(...b); const l = ptLab(px, py, px - 360, py + 120, 'পিনের ডগা', 'w', S.P(2, 0.15, 0.3), 44); s += l.s; u += l.u; }
    if (t > tc) u += labK(1340, 300, 'হাত সরে এল', 'p', cl((t - tc) / 0.4), 46);
    u += labK(300, 200, 'শহর', 'w', 1, 44);
    return { gl: true, svg: s, ui: u };
  }
  s += bg2();
  u += defBox(300, 'সংজ্ঞা', [['স্নায়ুর ভেতর দিয়ে যে', '', S.P(3, 0, 0.1)], ['সংবাদ বা অনুভূতি', 'sens', S.P(3, 0.25, 0.35)], ['প্রবাহিত হয়, তাকে', '', S.P(3, 0.4, 0.5)], ['স্নায়ুতাড়না', 'y', S.P(3, 0.6, 0.7)], ['বলে।', '', S.P(3, 0.6, 0.7)]], 1, 1500, 54);
  u += termK('স্নায়ুতাড়না', 'Nerve impulse', S.P(3, 0.7, 0.85), 1, 960, 720);
  return { svg: s, ui: u };
});
