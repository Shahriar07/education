/* ৩খ: W = mg term by term in its colours; 10 kg: W = 10 × 9.8 N = 98 N (as at school); measured with a spring balance marked in
   newtons: 1 kg hanging, the pointer at 9.8 N (2D picture of a spring balance as the book draws one). */
part('s03_p02', { scene: 3, label: '৩খ', title: "W = mg",
  screen: "সাদা প্যানেলে W (গোলাপি) = m (সবুজ) × g (লাল), পদে পদে। নিচে স্কুলের মতো হিসাব: W = ১০ কেজি × ৯.৮ মি/সে² = ৯৮ নিউটন। ডানে নিউটনে দাগ কাটা স্প্রিং নিক্তির ছবি, ১ কেজির বাটখারা ঝোলে, লাল কাঁটা ৯.৮-এ; লেবেল '১ কেজির ওজন ৯.৮ N'।" }, [
  { c: "ওজনকে W দিয়ে লেখা হয়। W সমান m গুণ g, অর্থাৎ ভর গুণ অভিকর্ষজ ত্বরণ।" },
  { c: "দশ কেজির একটা বস্তুর ওজন কত? W সমান দশ গুণ ৯.৮, অর্থাৎ ৯৮ নিউটন।" },
  { c: "ওজন মাপা যায় স্প্রিং নিক্তি দিয়ে। নিউটনে দাগ কাটা নিক্তিতে এক কেজি ঝোলালে কাঁটা দেখায় ৯.৮।" }
], function (t, S) {
  let s = bg2(), u = '';
  u += fpanel(140, 170, 1080, 250, 1);
  u += fline(140, 1080, 230, [[cqG('W', 'W'), S.P(0, 0.05, 0.15)], ['&nbsp;=&nbsp;', S.P(0, 0.15, 0.25)], [cqG('m', 'm'), S.P(0, 0.25, 0.35)], ['&nbsp;×&nbsp;', S.P(0, 0.3, 0.4)], [cqG('g', 'g'), S.P(0, 0.35, 0.45)]], 1, 96);
  if (t >= S.A(1)) { u += fpanel(140, 470, 1080, 330, S.P(1, 0, 0.1));
    u += calc(470, 520, [[cqG('W', 'W'), `${cqG('১০ কেজি', 'm')} × ${cqG('৯.৮ মি/সে²', 'g')}`, S.P(1, 0.3, 0.45)], ['', cqG('৯৮ নিউটন', 'W'), S.P(1, 0.6, 0.75)]], 1, 58, 2); }
  if (t >= S.A(2)) { const o = S.P(2, 0, 0.12), rd = 9.8 * ease(S.P(2, 0.3, 0.55));
    s += sbal2D(1560, 150, rd, 20, 'N', o, 470);
    s += `<g opacity="${o.toFixed(2)}"><rect x="1490" y="${F(150 + 470 + 96)}" width="140" height="90" rx="12" fill="#2f3337"/><text x="1560" y="${F(150 + 470 + 152)}" text-anchor="middle" font-family="Hind Siliguri" font-weight="700" font-size="34" fill="#fff">১ কেজি</text></g>`;
    u += labK(1560, 880, `১ কেজির ওজন ${cqG('৯.৮ N', 'W')}`, 'w', S.P(2, 0.55, 0.7), 46); }
  return { svg: s, ui: u };
});
