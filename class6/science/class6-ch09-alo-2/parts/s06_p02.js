/* ৬খ: case 2, fig 9.9 in motion (p. 78-79). O in front of a plane mirror MM′; two rays OA and OB reflect along AC and BD
   into the eye (fig99: A and B are found from the image I, so each ray obeys the law). A question with a pause; then the
   eye traces the rays back (dashed) and they meet at I behind the mirror; I is as far behind as O is in front. */
part('s06_p02', { scene: 6, label: '৬খ', title: "ঘটনা ২: চিত্র ৯.৯, প্রতিবিম্ব কীভাবে হয়",
  screen: "নেভি পটভূমি, হলুদ বৃত্তে ২, চিত্র ৯.৯: খাড়া দর্পণ MM′, বাঁয়ে ওপরে বিন্দু O, বাঁয়ে নিচে চোখ। O থেকে দুটি রশ্মি OA ও OB দর্পণে পড়ে, AC ও BD পথে চোখে ঢোকে। প্রশ্ন, বিরতি। তারপর দুটি রশ্মি সাদা ড্যাশে পেছনে টানা হয়, দর্পণের পেছনে I বিন্দুতে মেলে। সবুজ দাগে দুই দূরত্ব সমান।" }, [
  { c: "ঘটনা দুই, আয়নায় প্রতিবিম্ব। বিন্দু O থেকে দুটি রশ্মি, OA আর OB, দর্পণে পড়ে।", d: 6.4 },
  { c: "নিয়ম মেনে ফিরে, AC আর BD পথে চোখে ঢোকে।" },
  { c: "চোখের মনে হয়, আলো কোন দিক থেকে আসছে? একটু ভাবো।", d: 5.4 },
  { c: "চোখ রশ্মি দুটিকে সোজা পেছনে টেনে দেখে। তারা মেলে দর্পণের পেছনে, I বিন্দুতে। সেখানেই O-এর প্রতিবিম্ব।", d: 8.0 },
  { c: "আর I দর্পণের পেছনে ঠিক ততটা দূরে, O যতটা সামনে।" }
], function (t, S) {
  let s = bg(NAVY), u = '';
  s += `<circle cx="120" cy="190" r="50" fill="${Y}"/>`; u += `<div class="abs" style="left:70px;top:150px;width:100px;text-align:center;font-size:62px;font-weight:700;color:#0f1b3d">২</div>`;
  u += `<div class="abs" style="left:200px;top:160px"><span class="fig">চিত্র ৯.৯</span></div>`;
  const d = fig99({ inP: ease(S.P(0, 0.45, 0.95)), outP: ease(S.P(1, 0.05, 0.6)), back: ease(S.P(3, 0.05, 0.45)), I: S.P(3, 0.4, 0.55), dist: ease(S.P(4, 0.05, 0.5)) });
  s += d.svg; u += d.ui;
  if (t >= S.A(2) && t < S.A(3)) u += t9b(1450, 360, '?', '#fff', 0.7 + 0.3 * Math.sin((t - S.A(2)) * 5), 110);
  u += termCard('প্রতিবিম্ব', 'Image', S.P(3, 0.75, 0.85), 1 - S.P(4, 0, 0.1), 1500, 760, 0.7);
  return { svg: s, ui: u };
});
