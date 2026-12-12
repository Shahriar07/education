/* ৫খ: F = mg; the same force by the law of gravitation, F = GMm/d²; the two are equal, mg = GMm/d², the m cancels, g = GM/d². Written
   as at school, one step a line, the = signs one under another. */
part('s05_p02', { scene: 5, label: '৫খ', title: "g = GM/d²",
  screen: "নেভি প্যানেলে ধাপে ধাপে, = চিহ্ন এক সারিতে: অভিকর্ষ বল F = m g; আবার F = G M m / d²; তাই m g = G M m / d²; দুই পাশের m লাল দাগে কেটে যায়; শেষে g = G M / d² (হলুদ ফ্রেমে)। রং: F গোলাপি, m ও M সবুজ, g লাল, d নীল, G হলুদ।" }, [
  { c: "পৃথিবী m ভরের বস্তুকে যে বলে টানে, তা F সমান m গুণ g।" },
  { c: "আবার মহাকর্ষ সূত্রে, এই বলই F সমান G M m ভাগ d-এর বর্গ।" },
  { c: "দুটি সমান। তাই m g সমান G M m ভাগ d-এর বর্গ। দুই পাশের m কেটে যায়।" },
  { c: "থাকে, g সমান G M ভাগ d-এর বর্গ।" }
], function (t, S) {
  let s = bg2(), u = '';
  u += fpanel(260, 140, 1400, 820, 1);
  const cut = t >= S.A(2) ? S.P(2, 0.65, 0.8) : 0;
  const mC = h => `<span style="position:relative;display:inline-block">${h}<span style="position:absolute;left:-6px;right:-6px;top:50%;height:7px;background:#FF6B5E;transform:rotate(-20deg) scaleX(${cut.toFixed(2)});transform-origin:left"></span></span>`;
  const b = i => (t >= S.A(i + 1) ? 0.85 : 1);
  const L = [[cqG('F', 'F'), `${cqG('m', 'm')} ${cqG('g', 'g')}`, S.P(0, 0.05, 0.2) * b(0)],
    [cqG('F', 'F'), `${cqG('G', 'G')} ${cqG('M', 'm')}${cqG('m', 'm')} / ${cqG('d²', 'd')}`, t >= S.A(1) ? S.P(1, 0.05, 0.2) * b(1) : 0],
    [`${mC(cqG('m', 'm'))} ${cqG('g', 'g')}`, `${cqG('G', 'G')} ${cqG('M', 'm')}${mC(cqG('m', 'm'))} / ${cqG('d²', 'd')}`, t >= S.A(2) ? S.P(2, 0.05, 0.2) * b(2) : 0],
    [cqG('g', 'g'), `${cqG('G', 'G')} ${cqG('M', 'm')} / ${cqG('d²', 'd')}`, t >= S.A(3) ? S.P(3, 0.05, 0.2) : 0]];
  u += calc(900, 200, L, 1, 68, 2.4);
  if (t >= S.A(3)) u += `<div class="abs" style="left:640px;top:${200 + 3 * 68 * 2.4 - 26}px;width:620px;height:126px;border:6px solid ${Y};border-radius:26px;opacity:${S.P(3, 0.25, 0.4).toFixed(2)}"></div>`;
  return { svg: s, ui: u };
});
