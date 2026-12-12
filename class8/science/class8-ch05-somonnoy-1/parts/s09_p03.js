/* ৯গ: the puzzle that leads to the next video, and the next-video card */
part('s09_p03', { scene: 9, label: '৯গ', last: true, title: "পরের ভিডিও",
  screen: "বাঁয়ে সাদা প্যানেলে একটা কাণ্ডের আগা ধীরে আলোর দিকে বাঁকে, লেবেল \"কয়েক দিন\"। ডানে টেপ মোড়ানো টেনিস বল বাঁকা পথে উড়ে আসে, লেবেল \"এক মুহূর্তে\"। প্রশ্ন-কার্ড: তোমার শরীরে খবর চলে কী দিয়ে? তারপর \"পরের ভিডিও\" কার্ড: স্নায়ুতন্ত্র ও মস্তিষ্ক।" }, [
  { c: "গাছের বাঁকতে লাগে কয়েক দিন। কেউ বল ছুড়লে তুমি ধরো এক মুহূর্তে।" },
  { c: "তোমার শরীরে খবর চলে কী দিয়ে?", d: 5 },
  { c: "পরের ভিডিওতে জানব স্নায়ুতন্ত্র আর মস্তিষ্কের কথা।" }
], function (t, S) {
  let s = bg2(), u = '';
  const fade = t >= S.A(2) ? 1 - 0.6 * S.P(2, 0, 0.15) : 1;
  s += panelS(120, 330, 760, 480, S.P(0, 0, 0.15) * fade); s += panelS(1040, 330, 760, 480, S.P(0, 0.3, 0.45) * fade);
  const k = 0.85 * ease(S.P(0, 0.05, 0.5));
  s += `<g opacity="${(S.P(0, 0, 0.15) * fade).toFixed(2)}"><rect x="380" y="720" width="240" height="50" rx="10" fill="#c9a36a" stroke="#8a6a45" stroke-width="5"/>${stem2(shoot2(520, 725, 360, k))}${stimIcon(220, 430, 'light', 1, 40, t)}</g>`;
  u += labK(500, 380, 'কয়েক দিন', 'g', S.P(0, 0.1, 0.25) * fade, 48);
  /* the taped tennis ball on a parabola: x = x0 + vx τ, y = y0 − vy τ + ½ g τ² (screen units, g chosen for a 0.9 s flight) */
  const tau = 0.9 * cl(S.P(0, 0.55, 0.75)), bx = 1120 + 620 * tau / 0.9, by = 700 - 820 * tau + 911 * tau * tau;
  if (S.P(0, 0.55, 0.6) > 0) { let tr = ''; for (let q = 0; q <= tau; q += 0.03) tr += (tr ? 'L' : 'M') + F(1120 + 620 * q / 0.9) + ' ' + F(700 - 820 * q + 911 * q * q);
    s += `<g opacity="${fade.toFixed(2)}"><path d="${tr}" fill="none" stroke="#E57DB8" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/><circle cx="${F(bx)}" cy="${F(by)}" r="38" fill="#d6e84a" stroke="#6b7a1c" stroke-width="5"/><path d="M${F(bx - 36)} ${F(by - 8)} L${F(bx + 36)} ${F(by - 8)} L${F(bx + 36)} ${F(by + 12)} L${F(bx - 36)} ${F(by + 12)} Z" fill="#e8e3d6" opacity=".9"/></g>`; }
  u += labK(1420, 380, 'এক মুহূর্তে', 'p', S.P(0, 0.75, 0.85) * fade, 48);
  if (t >= S.A(1)) u += qcard2('তোমার শরীরে খবর চলে কী দিয়ে?', S.P(1, 0.05, 0.2), t < S.A(2) ? 1 : 1 - S.P(2, 0, 0.1), 140, 1200, 60);
  if (t >= S.A(2)) u += nextCard(560, 360, 800, 'স্নায়ুতন্ত্র ও মস্তিষ্ক', S.P(2, 0.1, 0.3));
  return { svg: s, ui: u };
});
