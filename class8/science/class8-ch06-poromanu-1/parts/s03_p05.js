/* ৩ঙ: the book's example 'ক': atomic number 17, mass number 35. Protons? electrons? neutrons? the student works it out first,
   then the school way, one step per line with the = signs under one another */
part('s03_p05', { scene: 3, label: '৩ঙ', last: true, title: "উদাহরণ: 'ক' মৌলের নিউট্রন কয়টা?",
  screen: "ওপরে কার্ড: 'ক' মৌল, পারমাণবিক সংখ্যা ১৭ (লাল), ভরসংখ্যা ৩৫ (কমলা)। প্রশ্নের পরে লাল বাক্সে প্রোটন ১৭, সবুজ বাক্সে ইলেকট্রন ১৭। নিউট্রনের প্রশ্নে থামা, \"নিজে হিসাব করো\"। তারপর স্কুলের মতো তিন লাইন, '=' এক সারিতে: নিউট্রনের সংখ্যা = ভরসংখ্যা − প্রোটনের সংখ্যা = ৩৫ − ১৭ = ১৮ (নীল)।" }, [
  { c: "একটা মৌল 'ক'-এর পারমাণবিক সংখ্যা সতেরো, ভরসংখ্যা পঁয়ত্রিশ। এর প্রোটন কয়টা?", d: 7.5 },
  { c: "সতেরোটা। আর ইলেকট্রন কয়টা?", d: 4.0 },
  { c: "সেটাও সতেরো। এবার নিউট্রন। আগে নিজে হিসাব করে দেখো।", d: 7.5 },
  { c: "নিউট্রনের সংখ্যা হলো ভরসংখ্যা বিয়োগ প্রোটনের সংখ্যা, মানে পঁয়ত্রিশ বিয়োগ সতেরো, আঠারো।" }
], function (t, S) {
  let s = bg2(), u = '';
  u += `<div class="abs" style="left:360px;top:120px;width:1200px;height:150px;box-sizing:border-box;background:#fff;border:4px solid #e6dcc6;border-radius:32px;box-shadow:0 10px 24px rgba(15,27,61,.1);display:flex;align-items:center;justify-content:center;gap:30px;opacity:${S.P(0, 0, 0.1).toFixed(2)}">` +
    `<span style="font-weight:700;font-size:58px;color:#0f1b3d">'ক' মৌল:</span>${chip2('পারমাণবিক সংখ্যা ১৭', 'r', 52)}${chip2('ভরসংখ্যা ৩৫', 'o', 52)}</div>`;
  if (t >= S.A(1)) u += valBox(560, 340, 'প্রোটন', BN(17), 'p', S.P(1, 0, 0.12));
  if (t >= S.A(2)) u += valBox(960, 340, 'ইলেকট্রন', BN(17), 'e', S.P(2, 0, 0.12));
  if (t >= S.A(2)) u += valBox(1360, 340, 'নিউট্রন', t >= S.A(3) ? BN(18) : '?', 'n', S.P(2, 0.3, 0.42));
  if (t >= S.A(2) && t < S.A(3)) u += labK(960, 560, 'নিজে হিসাব করো', 'y', S.P(2, 0.5, 0.6), 56);
  if (t >= S.A(3)) u += calc(520, [[cw('নিউট্রনের সংখ্যা', 'n'), cw('ভরসংখ্যা', 'A') + ' − ' + cw('প্রোটনের সংখ্যা', 'p'), S.P(3, 0.05, 0.25)], ['', cw('৩৫', 'A') + ' − ' + cw('১৭', 'p'), S.P(3, 0.45, 0.6)], ['', cw('১৮', 'n'), S.P(3, 0.75, 0.88)]], 880, 64, 1, 120);
  return { svg: s, ui: u };
});
