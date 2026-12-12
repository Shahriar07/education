/* ৫ক: does the speed stay the same while falling? A stone falls from the roof of a five-storey house (15 m), seen from the side,
   slowed down: v = gt (0 at the start, 9.8 m/s after 1 s, 17.1 m/s at the ground after 1.75 s); marks where it was each second;
   a speed meter beside it; then the table (0, 9.8, 19.6: every second 9.8 m/s more) and the term card. */
part('s05_p01', { scene: 5, label: '৫ক', first: true, title: "অভিকর্ষজ ত্বরণ",
  screen: "প্রশ্ন-কার্ড: পড়ার সময় কি বেগ একই থাকে? থামা। শহরের গলি, পাঁচতলা বাড়ির ছাদ (১৫ মি) পাশ থেকে; ছাদের কিনার থেকে পাথর পড়ে (ধীরগতিতে), পাশে বেগুনি বেগের মিটার: ০ → ৯.৮ (১ সে) → ১৭.১ মি/সে (মাটিতে, ১.৭৫ সে); প্রতি সেকেন্ডের জায়গায় দাগ। তারপর সারণি: ০ সে ০, ১ সে ৯.৮, ২ সে ১৯.৬ মি/সে; টার্ম কার্ড অভিকর্ষজ ত্বরণ / Acceleration due to gravity; চিহ্ন g (লাল), একক মি/সে²।" }, [
  { c: "পড়ার সময় কি বস্তুর বেগ একই থাকে? ভাবো।", d: 6 },
  { c: "পাঁচতলা বাড়ির ছাদ থেকে একটা পাথর পড়ছে। ধীরগতিতে দেখো।" },
  { c: "শুরুতে বেগ শূন্য। এক সেকেন্ড পরে বেগ ৯.৮ মিটার প্রতি সেকেন্ড। দুই সেকেন্ড পরে হতো ১৯.৬।" },
  { c: "প্রতি সেকেন্ডে বেগ ৯.৮ মিটার প্রতি সেকেন্ড করে বাড়ে। এই বেগ বৃদ্ধির হারকে বলে অভিকর্ষজ ত্বরণ, চিহ্ন g।" },
  { c: "এর একক মিটার প্রতি বর্গ সেকেন্ড।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(1)) { u += card(`<div style="font-size:60px">পড়ার সময় কি বস্তুর বেগ একই থাকে?</div>`, S.P(0, 0, 0.1), 1, 330, 1300, 60); return { svg: bg2(), ui: u }; }
  const T = DROP87.stoneT;
  const tp = t < S.A(2) ? -1 : Math.min(T, T * S.P(2, 0.05, 0.75));
  const cam = CV87.roof([7, 8.2, 26], [-4.5, 8.0, -2.55], 46);
  const P = W3.frame({ cam, v87: { roof: { t: tp } } });
  const X = DROP87.x - 0.2, Z = DROP87.z + 0.15, ys = tp < 0 ? 16.08 : DROP87.stone(tp);
  const [sx, sy] = P(X, ys, Z);
  s += `<circle cx="${F(sx)}" cy="${F(sy)}" r="26" fill="none" stroke="${Y}" stroke-width="6"/>`;
  /* marks each second */
  [[0, 16.08], [1, 15.02 - 4.9]].forEach(([k, yy]) => { if (tp >= k || (k === 0 && tp >= 0)) { const [mx, my] = P(X, yy, Z); s += `<line x1="${F(mx - 40)}" y1="${F(my)}" x2="${F(mx + 40)}" y2="${F(my)}" stroke="${GL('v')}" stroke-width="7"/>`; u += labK(mx + 210, my, `${BN(k)} সে: ${BNF(9.8 * k, 1)} মি/সে`, 'v', 1, 40); } });
  const v = tp < 0 ? 0 : 9.8 * tp;
  const m = meter(1760, 260, 560, v, 20, `${BNF(v, 1)} মি/সে`, 'v', 1); s += m.s; u += m.u + labK(1760, 210, 'বেগ', 'v', 1, 44);
  if (t >= S.A(2) && t < S.A(3)) u += labK(1450, 600, 'ধীরগতিতে', 'w', 1, 42);
  if (t >= S.A(3)) {
    u += fpanel(150, 200, 920, 470, S.P(3, 0, 0.1));
    const rows = [['সময়', 'বেগ'], ['০ সে', '০ মি/সে'], ['১ সে', '৯.৮ মি/সে'], ['২ সে', '১৯.৬ মি/সে']];
    rows.forEach(([a, b], i) => { const o = i ? S.P(3, 0.05 + i * 0.08, 0.13 + i * 0.08) : S.P(3, 0, 0.1); u += `<div class="abs" style="left:200px;width:820px;top:${230 + i * 92}px;display:grid;grid-template-columns:300px 520px;color:${i ? '#fff' : Y};font-weight:700;font-size:50px;opacity:${o.toFixed(2)}"><span>${a}</span><span style="color:${i ? GL('v') : Y}">${b}</span></div>`; });
    u += labK(610, 610, `প্রতি সেকেন্ডে +${cqG('৯.৮', 'g')} মি/সে`, 'w', S.P(3, 0.4, 0.5), 46);
    u += termK('অভিকর্ষজ ত্বরণ, g', 'Acceleration due to gravity', S.P(3, 0.6, 0.72), t >= S.A(4) ? 0.0 : 1, 960, 780, 0.8);
    if (t >= S.A(4)) u += labK(610, 760, `একক: ${cqG('মি/সে²', 'g')}`, 'w', S.P(4, 0, 0.15), 52); }
  return { gl: true, svg: s, ui: u };
});
