/* ৫গ: the book's labels one by one (আলো with two arrows, আলোকমুখী চলন, আলোকবিমুখী চলন), the conclusion, two term cards */
part('s05_p03', { scene: 5, label: '৫গ', last: true, title: "আলোকমুখী ও আলোকবিমুখী চলন",
  screen: "বইয়ের ছবির কোণ থেকে বোতল আর জানালা, স্থির। লেবেল একে একে: জানালা দিয়ে দুটি হলুদ তীর \"আলো\"; কাণ্ডের বাঁকে সবুজ \"আলোকমুখী চলন\"; মূলের বাঁকে লাল \"আলোকবিমুখী চলন\"। টার্ম কার্ড আলোকমুখী চলন / Positive phototropism, তারপর আলোকবিমুখী চলন / Negative phototropism। শেষে সিদ্ধান্তের কার্ড।" }, [
  { c: "আলো আসে জানালা দিয়ে।" },
  { c: "কাণ্ড আলোর দিকে বাঁকে। এটা আলোকমুখী চলন।" },
  { c: "মূল আলোর উল্টো দিকে বাঁকে। এটা আলোকবিমুখী চলন।" },
  { c: "তাহলে কাণ্ডে হয় আলোকমুখী, আর মূলে আলোকবিমুখী বৃদ্ধি ও চলন।" }
], function (t, S) {
  const X = Q85B.LAB, bx = -2.2 + 0.42, by = 0.875, bz = -0.3;
  const cam = CV85B.lab([bx + 0.42, by + 0.28, bz + 0.62], [bx - 0.12, by + 0.2, bz], 40);
  const P = W3.frame({ cam, sun: [-26, 13, 3], v85b: { lab: { ml: 1650, cork: true, seed: true, bend: 1, days: 1 } } });
  let s = '', u = '';
  u += `<div class="abs" style="right:60px;top:40px"><span class="fig">চিত্র ৫.১</span></div>`;
  const B = (x, y, z) => P(X + bx + x, by + y, bz + z), L = [0.881, -0.411, -0.1];
  const pa = S.P(0, 0.1, 0.4); [0.42, 0.3].forEach((y, i) => { const p0 = [X - 2.2, by + y + 0.12, bz + 0.02 * i], p1 = [p0[0] + L[0] * 0.25, p0[1] + L[1] * 0.25, p0[2] + L[2] * 0.25], [x0, y0] = P(...p0), [x1, y1] = P(...p1); s += arrow2(x0, y0, x0 + (x1 - x0) * pa, y0 + (y1 - y0) * pa, pa, '#FFC83D'); });
  const [ax, ay] = P(X - 2.2, by + 0.6, bz); u += labK(ax + 40, ay - 40, 'আলো', 'y', S.P(0, 0.3, 0.5), 46);
  const k1 = t >= S.A(1) ? S.P(1, 0.1, 0.25) : 0, k2 = t >= S.A(2) ? S.P(2, 0.1, 0.25) : 0, d = t >= S.A(3) ? 1 - 0.6 * S.P(3, 0, 0.1) : 1;
  const [sx, sy] = B(-0.07, 0.33, 0), [rx, ry] = B(0.06, 0.1, 0);
  u += labK(sx + 40, sy - 120, 'আলোকমুখী চলন', 'g', k1 * d, 46); u += labK(rx + 200, ry + 60, 'আলোকবিমুখী চলন', 'r', k2 * d, 46);
  if (t >= S.A(1) && t < S.A(2)) u += termK('আলোকমুখী চলন', 'Positive phototropism', S.P(1, 0.5, 0.62), 1, 1350, 820, 0.8);
  if (t >= S.A(2) && t < S.A(3)) u += termK('আলোকবিমুখী চলন', 'Negative phototropism', S.P(2, 0.5, 0.62), 1, 1350, 820, 0.8);
  if (t >= S.A(3)) u += caseCard(360, 760, 1200, 150, '✓', 'কাণ্ডে ' + hw('আলোকমুখী', 'g') + ', মূলে ' + hw('আলোকবিমুখী', 'r') + ' বৃদ্ধি ও চলন', '', 'w', S.P(3, 0.1, 0.25));
  return { gl: true, svg: s, ui: u };
});
