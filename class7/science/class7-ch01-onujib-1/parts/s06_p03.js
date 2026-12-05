/* ৬গ: case 3: algae, fungi and protozoa have a nucleus in its own membrane: ইউক্যারিওটা; then the three side by side */
part('s06_p03', { scene: 6, label: '৬গ', last: true, title: "কেস ৩: প্রকৃত কোষ, ইউক্যারিওটা; তিনটি পাশাপাশি",
  screen: "নম্বর-বৃত্ত ৩। বাঁয়ে কমলা প্রকৃত কোষ, ভেতরে নিজের পর্দায় ঘেরা কেন্দ্রিকা, তাতে হলুদ উপাদান (লেবেল \"কেন্দ্রিকা পর্দায় ঘেরা\")। ডানে কমলা কার্ড ইউক্যারিওটা বা প্রকৃতকোষী। শেষে তিনটি ছবি পাশাপাশি, নিচে: কোষ নেই / কেন্দ্রিকা ছড়ানো / কেন্দ্রিকা ঘেরা, যার যার রাজ্যের রঙে।" }, [
  { c: "কেস তিন, শৈবাল, ছত্রাক আর প্রোটোজোয়ার কোষ।" },
  { c: "এদের কেন্দ্রিকা নিজের পর্দায় ঘেরা, মানে সুগঠিত।" },
  { c: "তাই এরা রাজ্য তিনে: ইউক্যারিওটা, বা প্রকৃতকোষী।" },
  { c: "এবার তিনটি পাশাপাশি দেখো: কোষ নেই, কেন্দ্রিকা ছড়ানো, কেন্দ্রিকা ঘেরা।" }
], function (t, S) {
  let s = defs71() + bg2(), u = '';
  if (t < S.A(3)) {
    u += caseHead('৩', 'শৈবাল, ছত্রাক, প্রোটোজোয়া', 'o', 1);
    s += euCell(560, 590, 300, S.P(0, 0, 0.2), t);
    if (t >= S.A(1)) { const p = S.P(1, 0.1, 0.3); s += `<circle cx="${560 + 30}" cy="${590 - 15}" r="${F(118 + 6 * Math.sin(t * 3))}" fill="none" stroke="#8A3A0E" stroke-width="6" stroke-dasharray="14 10" opacity="${p.toFixed(2)}"/>`; u += labK(560, 900, 'কেন্দ্রিকা পর্দায় ঘেরা', 'o', p, 46); }
    u += kingCard('ইউক্যারিওটা', 'প্রকৃতকোষী', 'o', S.P(2, 0.3, 0.5), 1430, 590);
    return { svg: s, ui: u };
  }
  const X = [330, 960, 1590], K = ['v', 't', 'o'], T = ['কোষ নেই', 'কেন্দ্রিকা ছড়ানো', 'কেন্দ্রিকা ঘেরা'], N = ['একারিওটা', 'প্রোক্যারিওটা', 'ইউক্যারিওটা'];
  X.forEach((x, i) => { const p = S.P(3, 0.15 + i * 0.2, 0.3 + i * 0.2);
    s += `<g opacity="${p.toFixed(2)}"><rect x="${x - 290}" y="170" width="580" height="560" rx="34" fill="#fff" stroke="${K2C[K[i]].b}" stroke-width="6"/>` + (i === 0 ? virusCore(x, 430, 300) : i === 1 ? protoCell(x, 430, 460, 200) : euCell(x, 440, 150, 1, t)) + '</g>';
    u += labK(x, 250 - 40, N[i], K[i], p, 46); u += `<div class="abs" style="left:${x - 290}px;width:580px;top:640px;text-align:center;opacity:${p.toFixed(2)};font-weight:700;font-size:50px;color:${K2C[K[i]].t}">${T[i]}</div>`; });
  return { svg: s, ui: u };
});
