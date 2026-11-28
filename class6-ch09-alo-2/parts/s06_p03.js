/* ৬গ: case 3, fig 9.10 in motion (p. 79). A wall PQ hides O from the eye. The periscope: a tube with two parallel mirrors at
   45° to its walls. The light from O enters at A and meets M; question, pause; the two 45° angles appear before "৪৫" is
   said; the light turns down, meets N, turns again and leaves through B into the eye; traced back along NB it gives I. */
part('s06_p03', { scene: 6, label: '৬গ', title: "ঘটনা ৩: চিত্র ৯.১০, পেরিস্কোপ (প্রশ্ন)",
  screen: "নেভি পটভূমি, হলুদ বৃত্তে ৩, চিত্র ৯.১০: Z আকারের টিউব, দুই কোণে দুটি সমান্তরাল দর্পণ M ও N (৪৫°)। চোখের সামনে দেয়াল PQ। O থেকে আলো A মুখ দিয়ে ঢুকে M-এ পৌঁছায়; প্রশ্ন, বিরতি; M-এ অভিলম্ব আর দুই পাশে ৪৫° দেখা দেয়।" }, [
  { c: "ঘটনা তিন, চিত্র ৯.১০, পেরিস্কোপ। চোখের সামনে দেয়াল PQ, তাই ওপারের জিনিস সরাসরি দেখা যায় না।", d: 8.4 },
  { c: "লম্বা টিউবের দুই মাথায় দুটি দর্পণ, টিউবের দেয়ালের সাথে ৪৫ ডিগ্রি কোণে, পরস্পর সমান্তরাল।", d: 8.2 },
  { c: "O থেকে আলো A মুখ দিয়ে ঢুকে দর্পণ M-এ পড়ে। এবার আলো কোন দিকে যাবে? ভাবো।", d: 7.6 }
], function (t, S) {
  let s = bg(NAVY), u = '';
  s += `<circle cx="120" cy="190" r="50" fill="${Y}"/>`; u += `<div class="abs" style="left:70px;top:150px;width:100px;text-align:center;font-size:62px;font-weight:700;color:#0f1b3d">৩</div>`;
  u += `<div class="abs" style="left:200px;top:160px"><span class="fig">চিত্র ৯.১০</span></div>`;
  /* the light: to M during segment 2 (O→M is 620 of the whole path's 1430 px) */
  const tot = 1430, leg1 = 620 / tot, p = leg1 * ease(S.P(2, 0.1, 0.5));
  const d = fig910({ p, ang: S.P(2, 0.75, 0.9) });
  s += d.svg; u += d.ui;
  if (t >= S.A(2) + 0.5 * (S.E(2) - S.A(2))) u += t9b(1560, 420, '?', '#fff', 0.7 + 0.3 * Math.sin(t * 5), 110);
  return { svg: s, ui: u };
});
