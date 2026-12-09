/* ৪গ: Rutherford's conclusions in the book's terms, inside one gold atom (2D): particles pass by the tiny centre on computed
   hyperbolas (1/r = sin φ / b + D (cos φ − 1) / 2b²); the centre is the nucleus; most of the atom is empty; negative particles go round it */
part('s04_p03', { scene: 4, label: '৪গ', title: "নিউক্লিয়াস: ছোট্ট কেন্দ্র, চারপাশ ফাঁকা",
  screen: "সোনার পাত থেকে জুম করে একটি পরমাণুর ভেতর (2D)। মাঝে ছোট্ট বেগুনি কেন্দ্রে লাল ও নীল কণা। বাঁ দিক থেকে হলুদ কণাগুলো আসে: দূর দিয়ে যারা যায় তারা সোজা, কাছ দিয়ে যারা যায় তারা বেঁকে, মুখোমুখি একটা ফিরে আসে (পথ হিসাব করে আঁকা)। টার্ম কার্ড নিউক্লিয়াস। ফাঁকা জায়গায় সবুজ টিক \"বেশিরভাগ জায়গা ফাঁকা\"; সবুজ ঋণাত্মক কণা কেন্দ্রের চারপাশে ঘোরে, \"সৌরজগতের মতো\"।" }, [
  { c: "এ থেকে বোঝা গেল, পরমাণুর ধনাত্মক আধান আর প্রায় সব ভর একটা খুব ছোট জায়গায়, পরমাণুর কেন্দ্রে থাকে।" },
  { c: "এই কেন্দ্রের নাম নিউক্লিয়াস।" },
  { c: "পরমাণুর বেশিরভাগ জায়গা ফাঁকা। ঋণাত্মক কণাগুলো নিউক্লিয়াসকে কেন্দ্র করে ঘুরছে, অনেকটা সৌরজগতের মতো।" }
], function (t, S) {
  let s = bg2() + defs71(), u = '';
  const nx = 1000, ny = 520, D = 40;
  /* the atom's edge, faint */
  s += `<circle cx="${nx}" cy="${ny}" r="420" fill="#fbf8f0" stroke="#d9ceb0" stroke-width="5" stroke-dasharray="14 14"/>`;
  s += nuc2(nx, ny, 5, 6, 13, 1, 0.9 * S.P(0, 0.3, 0.5) + (t >= S.A(1) ? 0.1 : 0));
  /* incoming particles with impact parameters b (px): the path turns more the closer it passes */
  const BS = [-330, -230, -150, -90, -45, -2, 40, 85, 140, 210, 300];
  BS.forEach((b, i) => { const pts = hyperPath(nx, ny, b, D, 160, 820), k = S.P(0, 0.05 + i * 0.055, 0.3 + i * 0.055); s += track(pts, k, t >= S.A(1) ? 0.45 : 1); });
  if (t >= S.A(1)) u += termK('নিউক্লিয়াস', 'Nucleus', S.P(1, 0.1, 0.25), 1, 960, 900, 0.7) + labK(nx + 150, ny - 90, 'নিউক্লিয়াস', 'v', S.P(1, 0.2, 0.3), 46);
  if (t >= S.A(2)) { const ph = (t - S.A(2)) * 0.9;
    [[260, 0, 0.4], [340, 2.1, -0.6], [190, 4.2, 0.9]].forEach(([r, a0, tl], i) => { const a = a0 + ph * (1 + i * 0.2); s += `<ellipse cx="${nx}" cy="${ny}" rx="${r}" ry="${F(r * 0.55)}" fill="none" stroke="${K2C.g.b}" stroke-width="3" stroke-dasharray="6 14" opacity="${(0.6 * S.P(2, 0.4, 0.55)).toFixed(2)}" transform="rotate(${F(tl * 57)} ${nx} ${ny})"/>`;
      const ex = r * Math.cos(a), ey = r * 0.55 * Math.sin(a), c = Math.cos(tl), sn = Math.sin(tl); s += part2(nx + ex * c - ey * sn, ny + ex * sn + ey * c, 20, 'e', S.P(2, 0.4, 0.55)); });
    s += tickBig(560, 250, S.P(2, 0.1, 0.25)); u += labK(560, 340, 'বেশিরভাগ জায়গা ফাঁকা', 'g', S.P(2, 0.1, 0.25), 46);
    u += labK(1480, 200, 'সৌরজগতের মতো', 'g', S.P(2, 0.7, 0.8), 46); }
  u += labK(300, 150, 'সোনার একটি পরমাণু', 'w', 1, 44) + scaleNote(1440, 30, 1);
  return { svg: s, ui: u };
});
