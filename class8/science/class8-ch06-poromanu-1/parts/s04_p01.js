/* ৪ক: the wrong belief played out: if an atom were a solid ball, packed like marbles, particles shot at a thin gold foil should
   all stop or bounce back. Shown in the dim lab, with the foil's atoms as solid balls in a lens (rule 02: the wrong idea is shown) */
part('s04_p01', { scene: 4, label: '৪ক', first: true, title: "ভুল ধারণা: পরমাণু নিরেট বল",
  screen: "অন্ধকার পরীক্ষাগার, পাশ থেকে: সিসার ব্লক (কণার উৎস), ফ্রেমে খুব পাতলা সোনার পাত, চারপাশে গোল পর্দা। ওপরের ডানে গোল লেন্সে সোনার পাতের পরমাণু, ঠাসা নিরেট ধূসর-সোনালি বলের মতো; লেবেল \"যা অনেকে ভাবে\"। প্রশ্নের পরে লাল ড্যাশ পথে কয়েকটি কণা পাতে ধাক্কা খেয়ে ফিরে আসে, লেবেল \"তাহলে যা হওয়ার কথা\"।" }, [
  { c: "অনেকে ভাবে, পরমাণু একটা ছোট নিরেট বল, মার্বেলের মতো ঠাসা।" },
  { c: "তাহলে সোনার খুব পাতলা পাতে ধনাত্মক আধানের ছোট ছোট কণা ছুড়লে কী হবে?", d: 7.0 },
  { c: "নিরেট বলে ধাক্কা খেয়ে সব কণা আটকে যাওয়ার কথা, নয়তো ফিরে আসার কথা।" }
], function (t, S) {
  const cam = t < S.A(1) ? W3.mix(CV81.ru(0.9, 1.7, 0.6, 44), CV81.ru(0.35, 1.15, 0.32, 40), ease(S.P(0, 0, 0.8))) : CV81.ru(0.35, 1.15, 0.32, 40);
  const P = W3.frame({ cam, v81: { ru: { n: 0, t: 0, dark: true } } });
  let s = '', u = '';
  const R = Q8.RU, X = R.X, Y0 = R.TY + 0.12;
  const [sx, sy] = P(X + R.SRC - 0.07, R.TY + 0.14, R.TZ), [fx, fy] = P(X, Y0 + 0.04, R.TZ), [bx, by] = P(X + R.R * 0.7, Y0 + 0.08, R.TZ - R.R * 0.7);
  u += labK(sx, sy - 70, 'কণার উৎস', 'w', S.P(0, 0.15, 0.25), 42); u += labK(fx + 10, fy - 120, 'সোনার পাত', 'y', S.P(0, 0.3, 0.4), 44); u += labK(bx - 160, by + 40, 'গোল পর্দা', 'w', S.P(0, 0.45, 0.55), 42);
  /* the lens: atoms of the foil as packed solid balls (the wrong picture) */
  const lo = S.P(0, 0.55, 0.7);
  if (lo > 0) { let inner = ''; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) inner += ballSvg(1660 + i * 62 + (j % 2) * 31, 360 + j * 54, 30, '#e3c46a', '#8a6a1c', 1, 'gb' + (i + 3) + (j + 3));
    s += lens(1660, 360, 190, inner, lo, 'lru'); u += labK(1660, 600, 'যা অনেকে ভাবে', 'r', lo, 44);
    s += `<line x1="${F(fx + 20)}" y1="${F(fy + 10)}" x2="1480" y2="440" stroke="#E9B12E" stroke-width="5" stroke-dasharray="4 12" opacity="${lo.toFixed(2)}"/>`; }
  /* the expected outcome: particles stop at the foil or come straight back (red dashed) */
  if (t >= S.A(2)) for (let i = 0; i < 6; i++) { const k = S.P(2, 0.05 + i * 0.09, 0.45 + i * 0.09); if (k <= 0) continue; const z = R.TZ + (i - 2.5) * 0.008, yy = Y0 + (i % 3 - 1) * 0.008;
    const pts = k < 0.5 ? [[X + R.SRC, yy, z], [X + R.SRC + (-R.SRC) * (k / 0.5), yy, z]] : [[X + R.SRC, yy, z], [X - 0.004, yy, z], [X - 0.004 - (-R.SRC) * 0.8 * ((k - 0.5) / 0.5), yy + 0.01, z + 0.02 * (i - 2.5)]];
    s += path3(P, pts, '#FF6B5E', 9, '8 12', 1); s += dot3(P, pts[pts.length - 1], '#FFC83D', 10, 1); }
  if (t >= S.A(2)) u += labK(960, 210, 'তাহলে যা হওয়ার কথা', 'r', S.P(2, 0.4, 0.5), 48);
  return { gl: true, svg: s, ui: u };
});
