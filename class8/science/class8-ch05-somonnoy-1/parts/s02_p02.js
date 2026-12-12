/* ২খ: a twig in a bottle: a substance made in a leaf travels down the leaf stalk and up the stem to the far bud, which responds;
   term card ফাইটোহরমোন, "বৃদ্ধিকারক বস্তু" */
part('s02_p02', { scene: 2, label: '২খ', title: "ফাইটোহরমোন",
  screen: "স্টুডিওর টেবিলে পানির বোতলে একটা কাটা ডাল, চারটি পাতা, আগায় একটা কুঁড়ি। একটা পাতায় সাদা উজ্জ্বল বিন্দু তৈরি হয়, বোঁটা বেয়ে কাণ্ডে নামে, কাণ্ড বেয়ে দূরের কুঁড়িতে পৌঁছায়; ক্যামেরা পাশ থেকে বিন্দুর সঙ্গে উপরে প্যান করে। কুঁড়ি ফুলে উঠে লাল ফুল ফোটে। শেষে টার্ম কার্ড ফাইটোহরমোন / Phytohormone, নিচে \"বৃদ্ধিকারক বস্তু\"।" }, [
  { c: "আমাদের শরীরে খবর চলে স্নায়ু দিয়ে। কিন্তু উদ্ভিদের তো আলাদা কোনো তন্ত্র নেই।" },
  { c: "তাহলে পাতার খবর দূরের কুঁড়িতে যায় কীভাবে?", d: 5.5 },
  { c: "উদ্ভিদের কোষে তৈরি হয় বিশেষ জৈব রাসায়নিক পদার্থ। তৈরির জায়গা থেকে এরা যায় দূরের কোষে, সেখানকার কাজ নিয়ন্ত্রণ করে।" },
  { c: "এদের বলে ফাইটোহরমোন বা বৃদ্ধিকারক বস্তু।" }
], function (t, S) {
  const { v, at } = PL85;
  /* the path: the leaf's middle, its base, then up the stem to the tip bud (room-local of the studio table) */
  
  const k = t >= S.A(2) ? S.P(2, 0.05, 0.75) : 0, bud = t >= S.A(2) ? S.P(2, 0.7, 1) : 0;
  const yc = 0.95 + 0.2 * ease(k);
  const cam = t < S.A(2) ? W3.mix(CV85B.stu([0.55, 1.2, 0.75], [0, 0.98, 0], 40), CV85B.stu([0.32, 1.08, 0.48], [0, 0.98, 0], 36), ease(S.P(0, 0.2, 1))) : CV85B.stu([0.3, yc + 0.08, 0.46], [0, yc, 0], 36);
  const P = W3.frame({ cam, v85b: { stu: { twig: { bud } } } });
  let s = '', u = '';
  const L = V85B && V85B.twigLeaves ? V85B.twigLeaves[1] : null;
  if (L) { const T = V85B.twigPts, top = T[T.length - 1], base = Q85B.STU, Y = 0.76;
    const path = [L.mid, L.tip, L.p].map(p => [p.x + base, p.y + Y, p.z]);
    const i0 = T.findIndex(p => p.y >= L.p.y); for (let i = i0; i < T.length; i++) path.push([T[i].x + base, T[i].y + Y, T[i].z]);
    path.push([top.x + base, top.y + Y + 0.008, top.z]);
    if (k > 0) { s += path3(P, path, '#ffffff', 5, '3 12', 0.7);
      for (let j = 0; j < 5; j++) { const f = cl(k * 1.25 - j * 0.06); if (f <= 0 || f >= 1) continue; const n = path.length - 1, x = f * n, i = Math.min(n - 1, Math.floor(x)), q = x - i, p = path[i].map((c, m) => c + (path[i + 1][m] - c) * q), [px, py] = P(...p);
        s += `<circle cx="${F(px)}" cy="${F(py)}" r="12" fill="#fff6d8" stroke="#0f1b3d" stroke-width="4"/>`; } }
    const [mx, my] = P(...path[0]); u += labK(mx + 170, my + 30, 'পাতা', 'g', t >= S.A(2) ? S.P(2, 0, 0.12) : S.P(1, 0.3, 0.45), 44);
    const [bx, by] = P(...path[path.length - 1]); u += labK(bx - 190, by - 20, 'কুঁড়ি', 'p', S.P(1, 0.3, 0.45), 44); }
  if (t < S.A(2)) u += labK(1500, 240, 'আলাদা তন্ত্র নেই', 'r', S.P(0, 0.5, 0.65), 46);
  if (t >= S.A(3)) { u += termK('ফাইটোহরমোন', 'Phytohormone', S.P(3, 0.15, 0.3), 1, 960, 330); u += labK(960, 520, 'বা বৃদ্ধিকারক বস্তু', 't', S.P(3, 0.35, 0.5), 48); }
  return { gl: true, svg: s, ui: u };
});
