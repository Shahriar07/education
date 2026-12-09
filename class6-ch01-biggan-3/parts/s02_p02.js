/* ২খ: books laid one by one, seen from straight above: 4 in a row (120 / 30), 3 rows (60 / 20), 12 in all */
part('s02_p02', { scene: 2, label: '২খ', title: "বই একটা একটা করে",
  screen: "ওপর থেকে টেবিল। বই একটা একটা করে বসে, গোনা চলে; ক্যামেরা বাঁ থেকে ডানে প্রথম সারি ধরে চলে। লেবেল: টেবিল ১২০ সেমি ও ৬০ সেমি, বই ৩০ সেমি ও ২০ সেমি (সবুজ)। শেষে জুম আউট, ১২টি বই।" }, [
  { c: "চলো, বইগুলো একটা একটা করে বসাই। প্রথম সারিতে কয়টা ধরল?" },
  { c: "টেবিল একশো বিশ সেন্টিমিটার লম্বা, বই ত্রিশ সেন্টিমিটার। তাই এক সারিতে চারটা।" },
  { c: "টেবিল ষাট সেন্টিমিটার চওড়া, বই বিশ সেন্টিমিটার। তাই সারি হয় তিনটা।" },
  { c: "চার গুণ তিন, মোট বারোটা বই।" }
], function (t, S) {
  /* books: 1..4 during sentence 0, 5..12 during sentence 2 */
  const n = t < S.A(1) ? 1 + Math.floor(3.999 * S.P(0, 0.2, 0.85)) : t < S.A(2) ? 4 : 4 + Math.floor(8.999 * S.P(2, 0.15, 0.9));
  const drop = t < S.A(1) ? 0.1 * (1 - ease((3.999 * S.P(0, 0.2, 0.85)) % 1)) : 0;
  let cam;
  if (t < S.A(1)) cam = CV3.tTop(0.8, -0.45 + 0.9 * ease(S.P(0, 0.1, 0.95)));                            // pan left to right along the first row
  else if (t < S.A(3)) cam = W3.mix(CV3.tTop(0.72, 0.45), CV3.tTop(1.75, 0), ease(S.P(1, 0, 0.35)));
  else cam = W3.mix(CV3.tTop(1.75, 0), CV3.tTop(1.95, 0), ease(S.P(3, 0, 0.6)));
  const P = W3.frame({ cam, v3: { room: { books: Math.min(n, 12), drop: n <= 4 ? drop : 0 } } });
  const T = (x, z) => P(K5.X + K5.TX + x, K5.TY + 0.02, K5.TZ + z);
  let s = '', u = '';
  const line = (a, b, c, o) => o > 0 ? `<line x1="${F(a[0])}" y1="${F(a[1])}" x2="${F(b[0])}" y2="${F(b[1])}" stroke="#0f1b3d" stroke-width="16" stroke-linecap="round" opacity="${(0.6 * o).toFixed(2)}"/><line x1="${F(a[0])}" y1="${F(a[1])}" x2="${F(b[0])}" y2="${F(b[1])}" stroke="${c}" stroke-width="9" stroke-linecap="round" opacity="${o.toFixed(2)}"/>` : '';
  if (t >= S.A(1)) { const o = S.P(1, 0.1, 0.25) * (t < S.A(2) ? 1 : 0.55);
    const a = T(-0.6, 0.33), b = T(0.6, 0.33); s += line(a, b, Q3.len, o); u += labQ((a[0] + b[0]) / 2, a[1] + 58, '১২০ সেমি', Q3.len, o, 56);
    const c = T(-0.6, -0.3), d = T(-0.3, -0.3); s += line(c, d, Q3.len, S.P(1, 0.35, 0.5) * (t < S.A(2) ? 1 : 0.55)); u += labQ((c[0] + d[0]) / 2, c[1] - 52, '৩০ সেমি', Q3.len, S.P(1, 0.35, 0.5) * (t < S.A(2) ? 1 : 0.55), 52); }
  if (t >= S.A(2)) { const o = S.P(2, 0.05, 0.2);
    const a = T(0.63, -0.3), b = T(0.63, 0.3); s += line(a, b, Q3.len, o); u += labQ(a[0] + 140, (a[1] + b[1]) / 2, '৬০ সেমি', Q3.len, o, 56);
    const c = T(-0.63, -0.3), d = T(-0.63, -0.1); s += line(c, d, Q3.len, S.P(2, 0.2, 0.35)); u += labQ(c[0] - 140, (c[1] + d[1]) / 2, '২০ সেমি', Q3.len, S.P(2, 0.2, 0.35), 52); }
  u += readout(1380, 150, 'বই', BN(Math.min(n, 12)) + 'টি', 1);
  if (t >= S.A(3)) u += labQ(960, 150, '৪ × ৩ = ১২', Q3.num, S.P(3, 0.05, 0.2), 60);
  return { gl: true, svg: s, ui: u };
});
