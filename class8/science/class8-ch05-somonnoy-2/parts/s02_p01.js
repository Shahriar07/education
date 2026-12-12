/* ২ক: the question, then one cell that does everything, then the many-celled body: cell → tissue → organ → system, in picture frames
   from left to right (rule 04: coloured pictures, the organ the brain, the system by its parts). */
part('s02_p01', { scene: 2, label: '২ক', first: true, title: "কে সব কাজ মিলিয়ে চালায়?",
  screen: "প্রশ্ন-কার্ড: এই মুহূর্তে তোমার শরীরে কত কাজ একসাথে চলছে? থামা। চারটি চিহ্ন: দেখা, শোনা, শ্বাস, হৃৎস্পন্দন, আর প্রশ্ন: কে মিলিয়ে চালায়? তারপর ছবির ফ্রেমে একটা এককোষী জীব (অ্যামিবা), লেবেল 'একটি কোষই সব কাজ করে'। তারপর বাঁ থেকে ডানে চারটি ফ্রেম, তীর দিয়ে জোড়া: কোষ → টিস্যু → অঙ্গ (মস্তিষ্ক) → তন্ত্র (মস্তিষ্ক, মেরুরজ্জু, স্নায়ু)। শেষে হলুদ লেবেল: এত কোষের মধ্যে দ্রুত খবর চলা চাই।" }, [
  { c: "এই মুহূর্তে তোমার শরীরে কত কাজ একসাথে চলছে?", d: 5 },
  { c: "দেখছ, শুনছ, শ্বাস নিচ্ছ, হৃৎপিণ্ড চলছে। এসব কে মিলিয়ে চালায়?", d: 7 },
  { c: "এটা একটা এককোষী জীবের ছবি। একটা কোষই তার সব কাজ করে।" },
  { c: "আমাদের দেহ বহুকোষী। কোষ মিলে টিস্যু, টিস্যু মিলে অঙ্গ, অঙ্গ মিলে তন্ত্র।" },
  { c: "এত কোষের মধ্যে খুব দ্রুত খবর চলা চাই।" }
], function (t, S) {
  let s = bg2(), u = '';
  if (t < S.A(2)) {
    u += card(`<div style="font-size:58px">এই মুহূর্তে তোমার শরীরে<br>কত কাজ একসাথে চলছে?</div>`, S.P(0, 0, 0.1), 1, 170, 1300, 58);
    if (t >= S.A(1)) { const it = [['দেখা', 'b'], ['শোনা', 'b'], ['শ্বাস', 't'], ['হৃৎস্পন্দন', 'r']];
      it.forEach(([w, k], i) => { u += labK(390 + i * 380, 560, w, k, S.P(1, 0.05 + i * 0.1, 0.15 + i * 0.1), 52); });
      u += labK(960, 760, 'কে মিলিয়ে চালায়?', 'y', S.P(1, 0.5, 0.6), 58); }
    return { svg: s, ui: u };
  }
  /* the one cell: centre in sentence 3, small at the top left after */
  const k3 = t >= S.A(3) ? ease(S.P(3, 0, 0.15)) : 0;
  const ax = 960 + (250 - 960) * k3, ay = 520 + (260 - 520) * k3, sc = 1 - 0.55 * k3;
  { const f = picFrame(ax, ay, 640 * sc, 440 * sc, k3 > 0.5 ? '' : 'এককোষী জীব', S.P(2, 0, 0.1), t >= S.A(3) ? 0.5 : 1); s += f.s + oneCell(ax, ay, 150 * sc, t * 0.8, S.P(2, 0.05, 0.15)); u += f.u;
    if (t < S.A(3)) u += labK(960, 880, 'একটি কোষই সব কাজ করে', 'y', S.P(2, 0.4, 0.5), 48);
    else u += labK(ax + 300, ay, 'এককোষী', 'w', 0.6, 40); }
  if (t >= S.A(3)) {
    const X = [300, 740, 1180, 1620], Y0 = 600, W = 380, H = 380, cap = ['কোষ', 'টিস্যু', 'অঙ্গ: মস্তিষ্ক', 'তন্ত্র'];
    X.forEach((x, i) => { const o = S.P(3, 0.08 + i * 0.2, 0.18 + i * 0.2); if (o <= 0) return; const f = picFrame(x, Y0, W, H, cap[i], o); s += f.s; u += f.u;
      if (i === 0) s += cellA(x, Y0, 120, o);
      if (i === 1) s += `<defs><clipPath id="tc"><rect x="${x - W / 2 + 14}" y="${Y0 - H / 2 + 14}" width="${W - 28}" height="${H - 28}" rx="18"/></clipPath></defs><g clip-path="url(#tc)">${tissue(x, Y0, W, H, o)}</g>`;
      if (i === 2) s += brainSide(x, Y0 + 10, 0.66, o);
      if (i === 3) s += cnsPic(x - 10, Y0 - 140, 0.62, o);
      if (i < 3) s += arrow2(x + W / 2 + 6, Y0, X[i + 1] - W / 2 - 6, Y0, S.P(3, 0.18 + i * 0.2, 0.25 + i * 0.2), Y); });
  }
  if (t >= S.A(4)) u += labK(960, 930, 'এত কোষের মধ্যে দ্রুত খবর চলা চাই', 'y', S.P(4, 0.05, 0.2), 52);
  return { svg: s, ui: u };
});
