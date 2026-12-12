/* ৭গ: the book's question: the Earth goes round the Sun because of gravitation; why do the other planets? Four planets on their own
   orbits (not to scale), each with a pink arrow towards the Sun. Angular speeds ∝ r^-1.5 (Kepler) so the inner ones go faster. */
part('s07_p03', { scene: 7, label: '৭গ', last: true, title: "অন্য গ্রহগুলো কেন ঘোরে?",
  screen: "প্রশ্ন-কার্ড: পৃথিবী সূর্যের চারদিকে ঘোরে মহাকর্ষের জন্য। অন্য গ্রহগুলো কেন ঘোরে? থামা। মহাকাশ: মাঝে বড় সূর্য, চারটি কক্ষপথে বুধ, শুক্র, পৃথিবী, মঙ্গল ঘোরে (ভেতরেরগুলো দ্রুত); প্রতিটির উপর সূর্যের দিকে গোলাপি তীর। 'স্কেল অনুযায়ী নয়'।" }, [
  { c: "একটা প্রশ্ন। পৃথিবী সূর্যের চারদিকে ঘোরে মহাকর্ষের জন্য। অন্য গ্রহগুলো কেন ঘোরে?", d: 7 },
  { c: "উত্তর: একই মহাকর্ষ। সূর্য প্রতিটি গ্রহকে নিজের দিকে টানে।" },
  { c: "তাই বুধ, শুক্র, পৃথিবী, মঙ্গল, সবাই নিজের পথে সূর্যের চারদিকে ঘোরে।" }
], function (t, S) {
  let s = space87(), u = '';
  if (t < S.A(1)) { u += card(`<div style="font-size:54px">পৃথিবী সূর্যের চারদিকে ঘোরে মহাকর্ষের জন্য।<br>অন্য গ্রহগুলো কেন ঘোরে?</div>`, S.P(0, 0, 0.1), 1, 320, 1500, 54); return { svg: s, ui: u }; }
  const cx = 960, cy = 560;
  s += sun2D(cx, cy, 95);
  const PL = [['বুধ', 170, '#b9a58f', 16], ['শুক্র', 250, '#e8c27a', 24], ['পৃথিবী', 335, '#3d8fd6', 26], ['মঙ্গল', 420, '#d4643a', 20]];
  const tt = t - S.A(1);
  PL.forEach(([nm, r, c, pr2], i) => { const ry = r * 0.92, a = [0.3, 2.0, 3.6, 5.2][i] + tt * 0.08 * Math.pow(170 / r, 1.5);
    s += `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${ry}" fill="none" stroke="#7FD1FF" stroke-width="3" stroke-dasharray="6 12" opacity=".5"/>`;
    const x = cx + r * Math.cos(a), y = cy + ry * Math.sin(a), ux = (cx - x), uy = (cy - y), n = Math.hypot(ux, uy);
    s += `<circle cx="${F(x)}" cy="${F(y)}" r="${pr2}" fill="${c}"/>` + farrow(x + ux / n * (pr2 + 6), y + uy / n * (pr2 + 6), x + ux / n * (pr2 + 66), y + uy / n * (pr2 + 66), t >= S.A(1) ? S.P(1, 0.3, 0.45) : 0);
    if (t >= S.A(2)) u += labK(x + (x > cx ? 70 : -70), y + (i % 2 ? 45 : -40), nm, 'w', S.P(2, 0.05 + i * 0.12, 0.15 + i * 0.12), 40); });
  u += labK(960, 150, 'সূর্য প্রতিটি গ্রহকে টানে: মহাকর্ষ', 'p', S.P(1, 0.4, 0.55), 46);
  u += labK(1690, 130, 'স্কেল অনুযায়ী নয়', 'w', 1, 40);
  return { svg: s, ui: u };
});
