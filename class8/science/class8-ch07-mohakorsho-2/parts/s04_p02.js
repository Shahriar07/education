/* ৪খ: weight is not a property of the thing: in W = mg, m (green) stays fixed, g (red) changes from place to place, so W changes:
   1 kg at the pole 9.83 N, at the equator 9.78 N, on the Moon 1.63 N. */
part('s04_p02', { scene: 4, label: '৪খ', last: true, title: "ওজন বস্তুর নিজের ধর্ম নয়",
  screen: "প্রশ্ন: ওজন কি বস্তুর নিজের ধর্ম? সাদা প্যানেলে W = m × g; m (সবুজ) '১ কেজি' স্থির থাকে, পাশে তালা চিহ্ন; g (লাল) বদলায়: মেরু ৯.৮৩ → বিষুব ৯.৭৮ → চাঁদ ১.৬৩; W (গোলাপি) সাথে সাথে বদলায়। শেষে 'ওজন বস্তুর মৌলিক ধর্ম নয়'।" }, [
  { c: "তাহলে ওজন কি বস্তুর নিজের ধর্ম? না।", d: 5 },
  { c: "W সমান m গুণ g। ভর m সবসময় একই থাকে।" },
  { c: "কিন্তু g জায়গাভেদে বদলায়, তাই ওজনও বদলায়। ওজন বস্তুর মৌলিক ধর্ম নয়।" }
], function (t, S) {
  let s = bg2(), u = '';
  u += card(`<div style="font-size:56px">ওজন কি বস্তুর নিজের ধর্ম?</div>`, S.P(0, 0, 0.1), t >= S.A(1) ? 0.85 : 1, 140, 1100, 56);
  if (t >= S.A(1)) {
    const PL = [['মেরুতে', 9.83], ['বিষুবে', 9.78], ['চাঁদে', 1.63]];
    const i = t < S.A(2) ? 0 : Math.min(2, Math.floor(S.P(2, 0.05, 0.75) * 3));
    const [nm, g] = PL[i];
    u += fpanel(310, 330, 1300, 330, 1);
    u += fline(310, 1300, 400, [[cqG('W', 'W'), 1], ['&nbsp;=&nbsp;', 1], [cqG('m', 'm'), 1], ['&nbsp;×&nbsp;', 1], [cqG('g', 'g'), 1]], 1, 90);
    u += fline(310, 1300, 545, [[cqG(BN(g.toFixed(2)) + ' N', 'W'), 1], ['&nbsp;=&nbsp;', 1], [cqG('১ কেজি', 'm'), 1], ['&nbsp;×&nbsp;', 1], [cqG(BN(g.toFixed(2)), 'g'), 1]], 1, 62);
    u += labK(760, 720, 'ভর একই', 'g', S.P(1, 0.5, 0.65), 44);
    if (t >= S.A(2)) u += labK(1160, 720, nm, 'w', 1, 50);
    if (t >= S.A(2)) u += labK(960, 850, 'ওজন বস্তুর মৌলিক ধর্ম নয়', 'p', S.P(2, 0.75, 0.88), 50);
  }
  return { svg: s, ui: u };
});
