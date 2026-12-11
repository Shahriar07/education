/* ২খ: 2n², term by term (rule 08, pattern 2): n = the orbit's serial number; n = 1 gives 2, n = 2 (asked, with a pause) gives 8,
   n = 3 gives 18. The 3D model's three rings show their empty seats (2, 8, 18) as each line is said; the camera orbits from the top to
   the side. The calculation is written as at school, '=' under one another (pattern 8). */
part('s02_p02', { scene: 2, label: '২খ', title: "সর্বোচ্চ ইলেকট্রন: 2n²",
  screen: "বাঁয়ে 3D মডেল: বেগুনি নিউক্লিয়াস, তিনটি সবুজ বলয়, প্রতিটি বলয়ে সাদা বিন্দু, ইলেকট্রনের জায়গা (২, ৮, ১৮), লেবেল \"সাদা বিন্দু = ইলেকট্রনের জায়গা\"; প্রতিটি সংখ্যা বের হলে সেই বলয়ের জায়গাগুলো সবুজ ইলেকট্রনে ভরে; ক্যামেরা উপর থেকে ঘুরে কাত হয়। ডানে নেভি প্যানেলে সূত্র পদ ধরে ধরে: 2n² (হলুদ), n = কক্ষপথের ক্রমিক নম্বর। হিসাব স্কুলের মতো: n = ১ হলে 2 × 1² = ২; n = ২ হলে? (থামা) = ৮; n = ৩ হলে = ১৮।" }, [  { c: "কক্ষপথে সর্বোচ্চ কয়টি ইলেকট্রন থাকে, তার সূত্র: দুই এন স্কয়ার।" },
  { c: "এন মানে কক্ষপথের ক্রমিক নম্বর। নিউক্লিয়াসের কাছেরটা এক।" },
  { c: "এন সমান এক হলে, দুই গুণ এক গুণ এক, দুই।" },
  { c: "এবার তুমি বলো, এন সমান দুই হলে কত?", d: 4.5 },
  { c: "আট। আর তৃতীয় কক্ষপথে আঠারো।" }
], function (t, S) {
  const a = 0.5 + 0.35 * Math.sin(t * 0.08), el = 1.35 - 0.75 * ease(S.P(4, 0.2, 1) * (t >= S.A(4) ? 1 : 0));
  /* every ring shows its places (white dots) from the first worked number on, so the dots are seen before electrons fill them */
  const sp = t >= S.A(2) ? S.P(2, 0, 0.3) : 0, seats = [sp, sp, sp];
  const rings = t < S.A(1) ? 0.4 + 2.6 * S.P(0, 0.2, 0.7) : 3;
  /* the places fill as each number is worked out: 2 when n = 1, then 8 and 18 with the answer */
  const nE = t < S.A(2) ? 0 : t < S.A(4) ? 2 * S.P(2, 0.65, 0.95) : 2 + 8 * S.P(4, 0.2, 0.45) + 18 * S.P(4, 0.65, 0.95);
  W3.frame({ cam: CV82.at(a, el, 2.7, 40, 0.6), v82: { at: { sym: '', shells: [2, 8, 18], n: nE, rings, seats, ph: t * 0.3, hi: t >= S.A(2) && t < S.A(3) ? 0 : t >= S.A(3) && t < S.A(4) + 3 ? 1 : t >= S.A(4) + 3 ? 2 : -1 } } });
  let u = panel(1000, 140, 880, 780, 1);
  if (t >= S.A(2)) u += labK(1440, 850, 'সাদা বিন্দু = ইলেকট্রনের জায়গা', 'w', S.P(2, 0.1, 0.25), 44);
  const n2 = `<span style="color:${Y}">2n²</span>`, nY = s => `<span style="color:${Y}">${s}</span>`;
  u += `<div class="abs" style="left:1000px;width:880px;top:170px;text-align:center;font-weight:700;font-size:72px;color:#fff;opacity:${S.P(0, 0.4, 0.55).toFixed(2)}">সর্বোচ্চ ইলেকট্রন = ${n2}</div>`;
  if (t >= S.A(1)) u += `<div class="abs" style="left:1000px;width:880px;top:290px;text-align:center;font-weight:600;font-size:44px;color:#cfd8ee;opacity:${S.P(1, 0, 0.15).toFixed(2)}">${nY('n')} = কক্ষপথের ক্রমিক নম্বর</div>`;
  const L = [];
  if (t >= S.A(2)) { L.push([`${nY('n')} = ১ হলে, ${n2}`, `২ × ১²`, S.P(2, 0.1, 0.3)]); L.push(['', `<span style="color:${C82.e}">২</span>`, S.P(2, 0.55, 0.7)]); }
  if (t >= S.A(3)) L.push([`${nY('n')} = ২ হলে, ${n2}`, t >= S.A(4) ? `২ × ২² = <span style="color:${C82.e}">৮</span>` : '?', S.P(3, 0.1, 0.3)]);
  if (t >= S.A(4)) L.push([`${nY('n')} = ৩ হলে, ${n2}`, `২ × ৩² = <span style="color:${C82.e}">১৮</span>`, S.P(4, 0.5, 0.65)]);
  u += calcK(390, L, 1480, 50, 1, 110);
  u += labK(500, 880, 'প্রথম কক্ষপথ ২, দ্বিতীয় ৮, তৃতীয় ১৮', 'g', t >= S.A(4) ? S.P(4, 0.8, 0.9) : 0, 44);
  u += scaleNoteK(40, 140, 1);
  return { gl: true, ui: u };
});
