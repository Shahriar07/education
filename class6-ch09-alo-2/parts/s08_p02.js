/* ৮খ: the steps, from the side. The box stands on end; a window near the top of one face and near the bottom of the other;
   the near face turns see-through to show the inside; the two mirrors go in at 45°, parallel (the angles are on screen
   before "৪৫" is said); then the light's path: in at the top window, down from the top mirror, out at the bottom window. */
part('s08_p02', { scene: 8, label: '৮খ', title: "নিজে করো: বানানোর ধাপ",
  screen: "3D টেবিলে খাড়া করা জুতার বাক্স, পাশ থেকে দেখা। ধাপ ১: ওপরে সামনের দিকে আর নিচে পেছনের দিকে জানালা। বাক্সের কাছের দেয়াল স্বচ্ছ হয়ে ভেতর দেখায়। ধাপ ২: দুই মাথায় দুটি আয়না ৪৫°-এ, সমান্তরাল (হলুদ বৃত্তে ধাপের নম্বর, ৪৫° লেখা)। ধাপ ৩: হলুদ রশ্মি ওপরের জানালা দিয়ে ঢুকে দুই আয়নায় ঘুরে নিচের জানালা দিয়ে বের হয়।" }, [
  { c: "এক, বাক্সটা খাড়া করে ওপরে এক দিকে আর নিচে উল্টো দিকে একটা করে জানালা কাটো।", d: 7.0 },
  { c: "দুই, দুই মাথায় আয়না দুটি ৪৫ ডিগ্রি কোণে, পরস্পর সমান্তরাল করে টেপ দিয়ে আটকাও।", d: 7.4 },
  { c: "আলো চলবে এভাবে: ওপরের জানালা দিয়ে ঢুকে, দুই আয়নায় ঘুরে, নিচের জানালা দিয়ে বের হবে।", d: 7.4 }
], function (t, S) {
  const see = ease(S.P(0, 0.6, 0.95)), mirrors = ease(S.P(1, 0.0, 0.2));
  const P = W3.frame({ cam: C9H.side(), t, sunK: 0, dim: 0.2, ps: { mode: 'build', see, mirrors } });
  let s = '', u = '';
  const step = t < S.A(1) ? 1 : t < S.A(2) ? 2 : 3;
  s += `<circle cx="120" cy="190" r="50" fill="${Y}"/>`; u += `<div class="abs" style="left:70px;top:150px;width:100px;text-align:center;font-size:62px;font-weight:700;color:#0f1b3d">${BN(step)}</div>`;
  const x0 = PS.X + PS.BX;
  { const [x, y] = P(x0 + PS.W / 2, PS.yTop, 0); u += lab(x + 150, y - 80, 'ওপরের জানালা', 'name', S.P(0, 0.2, 0.35)); }
  { const [x, y] = P(x0 - PS.W / 2, PS.yBot, 0); u += lab(x - 160, y + 80, 'নিচের জানালা', 'name', S.P(0, 0.35, 0.5)); }
  if (t >= S.A(1)) { const a = S.P(1, 0.05, 0.2); const [x1, y1] = P(x0, PS.yTop, 0), [x2, y2] = P(x0, PS.yBot, 0);
    u += t9b(x1 - 150, y1 - 30, '৪৫°', COL9B.inc, a, 58) + t9b(x2 + 150, y2 + 30, '৪৫°', COL9B.inc, a, 58); }
  if (t >= S.A(2)) { const pth = psPath(), p = ease(S.P(2, 0.05, 0.8)), segs = [0.35, PS.yTop - PS.yBot, 0.3], tot = segs[0] + segs[1] + segs[2]; let left = p * tot; const pts = [pth[0]];
    for (let i = 0; i < 3 && left > 0; i++) { const f = Math.min(1, left / segs[i]); pts.push(pth[i].map((v, j) => v + (pth[i + 1][j] - v) * f)); left -= segs[i]; }
    s += path3(P, pts, Y, 9, '', 1); }
  return { gl: true, svg: s, ui: u };
});
