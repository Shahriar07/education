/* ৫গ: চিত্র ৫.৩, the lower row: the order goes from the centre (left) to the organs (right) along three neurons (pink). Term card
   আজ্ঞাবাহী স্নায়ু; then both rows together: a loop. */
part('s05_p03', { scene: 5, label: '৫গ', last: true, title: "চিত্র ৫.৩: হুকুম ফিরে যায়",
  screen: "একই প্রবাহ চিত্র। নিচের সারিতে তিনটি নিউরন বাঁ থেকে ডানে; গোলাপি বিন্দু বাঁ থেকে ডানে চলে। গোলাপি তীর আর লেবেল 'আজ্ঞাবাহী নিউরন তন্তু'। টার্ম কার্ড আজ্ঞাবাহী স্নায়ু / Motor nerve। শেষে উপরে নীল, নিচে গোলাপি বিন্দু একসাথে চলে, দুই প্রান্তে বাঁকা তীর: একটা চক্র।" }, [
  { c: "কেন্দ্র খবরটা বুঝে হুকুম পাঠায়, এবার বাঁ থেকে ডানে।" },
  { c: "হুকুম নিউরন থেকে নিউরনে গিয়ে পৌঁছায় অঙ্গে আর পেশিতে।" },
  { c: "যে স্নায়ু হুকুম কেন্দ্র থেকে অঙ্গে নেয়, তাকে বলে আজ্ঞাবাহী স্নায়ু।" },
  { c: "উপরে খবর যায়, নিচে হুকুম ফেরে। দুটো মিলে একটা চক্র।" }
], function (t, S) {
  let s = bg2(), u = figTag('চিত্র ৫.৩', 1) + flowBoxes(1);
  const F8 = FL85;
  F8.top.forEach(([a, b]) => { s += neuronH(a, b, F8.yT, F8.s, t < S.A(3) ? 0.4 : 1); });
  s += arrow2(1440, F8.yT - 110, 520, F8.yT - 110, t < S.A(3) ? 0.4 : 1, NC('sens'));
  F8.bot.forEach(([a, b], i) => { s += neuronH(a, b, F8.yB, F8.s, S.P(0, 0.2 + i * 0.12, 0.32 + i * 0.12)); });
  const k = t < S.A(3) ? ((t - S.A(0)) / (S.A(2) - S.A(0))) : ((t - S.A(3)) % 4) / 4;
  if (t < S.A(2) || t >= S.A(3)) s += flowDot(F8.bot, F8.yB, Math.min(0.999, k), NC('mot'));
  if (t >= S.A(3)) s += flowDot(F8.top, F8.yT, ((t - S.A(3)) % 4) / 4, NC('sens'));
  s += arrow2(520, F8.yB + 110, 1440, F8.yB + 110, S.P(0, 0.4, 0.6), NC('mot')); u += labK(980, F8.yB + 160, 'আজ্ঞাবাহী নিউরন তন্তু', 'p', S.P(0, 0.5, 0.65), 44);
  if (t >= S.A(2) && t < S.A(3)) u += termK('আজ্ঞাবাহী স্নায়ু', 'Motor nerve', S.P(2, 0.3, 0.45), 1, 960, 600, 0.85);
  if (t >= S.A(3)) { const o = S.P(3, 0.2, 0.4); s += `<path d="M 440 ${F8.yT} C 400 ${F8.yT + 120}, 400 ${F8.yB - 120}, 440 ${F8.yB}" fill="none" stroke="${Y}" stroke-width="7" opacity="${o.toFixed(2)}"/>` +
      `<path d="M 1480 ${F8.yB} C 1520 ${F8.yB - 120}, 1520 ${F8.yT + 120}, 1480 ${F8.yT}" fill="none" stroke="${Y}" stroke-width="7" opacity="${o.toFixed(2)}"/>`; u += labK(960, 510, 'চক্র', 'y', o, 52); }
  return { svg: s, ui: u };
});
