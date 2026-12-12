/* ৩খ: F = G m₁m₂/d² built term by term in each quantity's colour; G, the universal gravitational constant: 1 kg and 1 kg, 1 m apart,
   the force is G (worked as at school, one line a step). The figure stays small at the top (rule 08, pattern 4). */
part('s03_p02', { scene: 3, label: '৩খ', title: "F = G m₁m₂ / d²",
  screen: "ওপরে ছোট করে চিত্র ৭.১ থাকে। নেভি প্যানেলে সূত্র পদে পদে: F (গোলাপি) = G (হলুদ) × m₁m₂ (সবুজ) / d² (নীল)। টার্ম কার্ড: সর্বজনীন মহাকর্ষীয় ধ্রুবক / Universal gravitational constant। তারপর স্কুলের মতো হিসাব: m₁ = ১ কেজি, m₂ = ১ কেজি, d = ১ মি হলে F = G × ১ × ১ / ১² = G।" }, [
  { c: "এই সূত্রকে লেখা যায় এভাবে: F সমান G গুণ m₁ গুণ m₂, ভাগ d-এর বর্গ।" },
  { c: "F হলো মহাকর্ষ বল, m₁ আর m₂ দুটি ভর, d তাদের দূরত্ব।" },
  { c: "আর G একটি ধ্রুবক, তার নাম সর্বজনীন মহাকর্ষীয় ধ্রুবক।" },
  { c: "১ কেজির দুটি বস্তু ১ মিটার দূরে থাকলে তাদের মধ্যে যে বল, তার মানই G।" }
], function (t, S) {
  let s = bg2(), u = '';
  /* the small figure */
  s += mass2D(760, 220, 62, 'm₁', 'm') + mass2D(1160, 220, 46, 'm₂', 'm');
  s += farrow(830, 220, 920, 220) + farrow(1105, 220, 1015, 220);
  s += `<line x1="760" y1="310" x2="1160" y2="310" stroke="${GL('d')}" stroke-width="6"/>`; u += labK(960, 310, 'd', 'b', 1, 46);
  const P0 = k => S.P(0, k, k + 0.12), dim = (k) => t >= S.A(1) && !(t < S.A(2) && k) ? 0.85 : 1;
  void dim;
  u += fpanel(360, 380, 1200, 260, 1);
  const sp = t < S.A(1) ? 1 : 0.85, hl = (i) => (t >= S.A(1) && t < S.A(2) && (i === 0 || i === 2 || i === 3)) || (t >= S.A(2) && t < S.A(3) && i === 1) ? 1 : sp;
  u += fline(360, 1200, 440, [[cqG('F', 'F'), P0(0.05), hl(0)], ['&nbsp;=&nbsp;', P0(0.2)], [cqG('G', 'G'), P0(0.3), hl(1)], [frac(cqG('m₁m₂', 'm'), cqG('d²', 'd'), 72), P0(0.45), Math.min(hl(2), hl(3))]], 1, 80);
  if (t >= S.A(1) && t < S.A(2)) { const o = S.P(1, 0, 0.1); u += labK(560, 720, 'F = মহাকর্ষ বল', 'p', o, 44) + labK(960, 720, 'm₁, m₂ = ভর', 'g', S.P(1, 0.3, 0.4), 44) + labK(1360, 720, 'd = দূরত্ব', 'b', S.P(1, 0.6, 0.7), 44); }
  if (t >= S.A(2) && t < S.A(3)) u += termK('সর্বজনীন মহাকর্ষীয় ধ্রুবক', 'Universal gravitational constant', S.P(2, 0.1, 0.25), 1, 960, 800, 0.8);
  if (t >= S.A(3)) u += calc(900, 680, [[cqG('F', 'F'), `${cqG('G', 'G')} × ${cqG('১ কেজি', 'm')} × ${cqG('১ কেজি', 'm')} / (${cqG('১ মি', 'd')})²`, S.P(3, 0.05, 0.2)], ['', cqG('G', 'G'), S.P(3, 0.45, 0.6)]], 1, 54);
  return { svg: s, ui: u };
});
