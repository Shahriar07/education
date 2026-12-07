/* ৬গ: case 3: isotopes are usually unstable; an unstable isotope gives out radioactive rays and particles: তেজস্ক্রিয় আইসোটোপ */
part('s06_p03', { scene: 6, label: '৬গ', title: "কেস ৩: তেজস্ক্রিয় আইসোটোপ",
  screen: "একটি অস্থায়ী আইসোটোপের নিউক্লিয়াস (ট্রিটিয়াম, ১ প্রোটন ২ নিউট্রন) কাঁপে; তা থেকে হলুদ ঢেউ খেলানো রশ্মি চারদিকে বেরোয়, সঙ্গে ছোট কণা ছিটকে যায়। লেবেল \"রশ্মি\", \"কণা\"। টার্ম কার্ড তেজস্ক্রিয় আইসোটোপ / Radioactive Isotope; নম্বর ৩ দেওয়া কার্ড।" }, [
  { c: "তিন, সাধারণত আইসোটোপ অস্থায়ী।" },
  { c: "অস্থায়ী আইসোটোপ নানা রকম তেজস্ক্রিয় রশ্মি আর কণা বিকিরণ করে।" },
  { c: "তাই এদের বলে তেজস্ক্রিয় আইসোটোপ।" }
], function (t, S) {
  let s = bg2() + defs71(), u = '';
  const x = 960, y = 480, sh = 4 * Math.sin(t * 23) * S.P(0, 0.3, 0.6);
  s += nuc2(x + sh, y, 1, 2, 34, 1, 0.7);
  u += labK(x, 280, 'অস্থায়ী আইসোটোপ', 'w', S.P(0, 0.3, 0.45), 48);
  if (t >= S.A(1)) { const k = S.P(1, 0.05, 0.6);
    [-150, -60, 30, 120, 210].forEach((a, i) => { const r = a * Math.PI / 180; s += rayWave(x + 110 * Math.cos(r), y + 110 * Math.sin(r), x + 520 * Math.cos(r), y + 400 * Math.sin(r), k, t + i, 1); });
    [[-100, 0.2], [70, 0.45], [160, 0.7]].forEach(([a, d]) => { const q = (S.P(1) * 1.4 - d) % 1; if (q > 0) { const r = a * Math.PI / 180, L = 100 + 420 * q; s += `<circle cx="${F(x + L * Math.cos(r))}" cy="${F(y + L * 0.78 * Math.sin(r))}" r="13" fill="#FFC83D" stroke="#6E4C00" stroke-width="4"/>`; } });
    u += labK(1460, 330, 'তেজস্ক্রিয় রশ্মি', 'y', S.P(1, 0.3, 0.4), 46); u += labK(480, 700, 'কণা', 'y', S.P(1, 0.5, 0.6), 46); }
  if (t >= S.A(2)) { u += termK('তেজস্ক্রিয় আইসোটোপ', 'Radioactive Isotope', S.P(2, 0.05, 0.2), 1, 960, 860, 0.7); }
  u += scaleNote(1440, 30, t < S.A(2) ? 1 : 0);
  return { svg: s, ui: u };
});
