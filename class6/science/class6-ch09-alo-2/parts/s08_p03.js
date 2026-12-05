/* ৮গ: using it. A stack of books hides a mango from your eye at the bottom window; the top window looks over the books.
   The light from the mango goes into the top window, turns twice at the mirrors and comes out to your eye (a labelled eye).
   Then the question for the comments. */
part('s08_p03', { scene: 8, label: '৮গ', last: true, title: "নিজে করো: ফল, কমেন্টে প্রশ্ন",
  screen: "3D টেবিলে বইয়ের উঁচু স্তূপ, তার ওপারে একটা বাক্সের ওপর আম। বইয়ের এপাশে খাড়া পেরিস্কোপ; নিচের জানালায় \"তুমি\" চিহ্নিত চোখ। আম থেকে হলুদ রশ্মি ওপরের জানালা দিয়ে ঢুকে দুই আয়নায় ঘুরে চোখে আসে। প্রশ্ন-কার্ড: কেন এমন হলো? উত্তরটা কমেন্টে লিখে জানাও।" }, [
  { c: "এবার বইয়ের উঁচু স্তূপের আড়াল থেকে নিচের জানালায় চোখ রাখো।" },
  { c: "ওপারের আমটা দেখা যাচ্ছে! আলো দুই আয়নায় দুবার ঘুরে তোমার চোখে এল।", d: 6.6 },
  { c: "কেন এমন হলো? উত্তরটা কমেন্টে লিখে জানাও।" },
  { d: 1.2 }
], function (t, S) {
  const P = W3.frame({ cam: C9H.use(), t, sunK: 0, dim: 0.2, ps: { mode: 'use', see: 1, mirrors: 1 } });
  let s = '', u = '';
  const x0 = PS.X + PS.BX, pth = psPath([PS.X + PS.MANGO[0] - 0.04, PS.yTop, 0]);
  const p = ease(S.P(1, 0.0, 0.6)), segs = pth.slice(1).map((q, i) => Math.hypot(...q.map((v, j) => v - pth[i][j]))), tot = segs.reduce((a, b) => a + b, 0);
  let left = p * tot; const pts = [pth[0]];
  for (let i = 0; i < 3 && left > 0; i++) { const f = Math.min(1, left / segs[i]); pts.push(pth[i].map((v, j) => v + (pth[i + 1][j] - v) * f)); left -= segs[i]; }
  if (p > 0) s += path3(P, pts, Y, 9, '', 1);
  { const [x, y] = P(x0 - 0.3, PS.yBot, 0); const ob = observer(x - 20, y - 10, 'তুমি', S.P(0, 0.2, 0.4)); s += ob.svg; u += ob.ui; }
  { const [x, y] = P(PS.X + PS.BOOKS.x, PS.TOP + PS.BOOKS.h, 0); u += lab(x, y - 50, 'বইয়ের স্তূপ', 'name', S.P(0, 0.1, 0.25)); }
  { const [x, y] = P(PS.X + PS.MANGO[0], PS.yTop + 0.08, 0); u += lab(x, y - 50, 'আম', 'name', S.P(0, 0.3, 0.45)); }
  if (t >= S.A(2)) u += card('কেন এমন হলো?<br><span style="font-size:48px">উত্তরটা কমেন্টে লিখে জানাও</span>', S.P(2, 0.05, 0.25), 1, 300, 1100, 64);
  return { gl: true, svg: s, ui: u };
});
