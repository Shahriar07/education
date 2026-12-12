/* ৭খ: around us, city: a bedroom at 3 at night. The heartbeat runs on (a trace at about 70 a minute, no number): মেডুলা. The cold night
   and sleep: the hypothalamus, the lower part of the cerebrum, as the book says; the কাঁথা on the bed. */
part('s07_p02', { scene: 7, label: '৭খ', title: "রাত তিনটা: ঘুমেও কাজ চলে",
  screen: "শহরের ফ্ল্যাটের শোবার ঘর, রাত, ঘড়িতে ৩টা, জানালায় রাতের শহর, নীল রাতবাতি, বিছানায় কাঁথা। ক্যামেরা ধীরে বিছানার দিকে। নিচে বাঁয়ে প্যানেলে হৃৎস্পন্দনের রেখা চলছে, ট্যাগ 'মেডুলা: ঘুমেও হৃৎস্পন্দন, শ্বাস'। তারপর মস্তিষ্কের ছোট ছবিতে গুরুমস্তিষ্কের নিচের অংশে বিন্দু, ট্যাগ 'হাইপোথ্যালামাস: শীত, ঘুম'।" }, [
  { c: "শহরে রাত তিনটা। তুমি ঘুমিয়ে আছ, তবু হৃৎপিণ্ড চলছে, শ্বাস চলছে। এটা চালায় মেডুলা।" },
  { c: "গুরুমস্তিষ্কের নিচের অংশ হাইপোথ্যালামাস। শীত লাগা আর ঘুম এর সাথে যুক্ত, তাই শীতের রাতে কাঁথা টেনে নাও।" }
], function (t, S) {
  let s = '', u = '';
  const P = W3.frame({ cam: CV852.bedroom(ease(cl(t / (S.A(2) || 20)))), v852: { bed: { hour: 3 } } });
  const [cx, cy] = P(Q852.BR.X + Q852.BR.W / 2 - 0.02, 1.95, -0.6);
  u += labK(cl(cx - 170, 200, 1700), cl(cy, 220, 860), 'রাত ৩টা', 'w', S.P(0, 0.05, 0.2), 44);
  s += panelNv(80, 600, 720, 300, S.P(0, 0.2, 0.35)) + `<defs><clipPath id="hl"><rect x="100" y="620" width="680" height="260" rx="24"/></clipPath></defs><g clip-path="url(#hl)">${heartLine(110, 790, 660, 110, t, NL('r'), S.P(0, 0.25, 0.4))}</g>`;
  u += labK(440, 650, 'হৃৎস্পন্দন চলছে', 'r', S.P(0, 0.3, 0.42), 42);
  s += panelNv(1400, 560, 470, 380, S.P(0, 0.5, 0.6));
  const hy = t >= S.A(1) ? S.P(1, 0.05, 0.2) : 0;
  s += brainSide(1635, 770, 0.72, S.P(0, 0.5, 0.6), { med: t < S.A(1) ? 1 : 0 }, t < S.A(1) ? 1 : 0);
  if (t < S.A(1)) u += labK(1635, 520, 'মেডুলা', 'v', S.P(0, 0.6, 0.72), 48);
  else { s += `<circle cx="${F(1635 - 0.72 * 10)}" cy="${F(770 - 0.72 * 12)}" r="16" fill="${NL('g')}" stroke="#fff" stroke-width="4" opacity="${hy.toFixed(2)}"/>`; u += labK(1560, 520, 'হাইপোথ্যালামাস: শীত, ঘুম', 'g', hy, 44); }
  return { gl: true, svg: s, ui: u };
});
