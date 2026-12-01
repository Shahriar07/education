/* ৫খ: the activity of fig 9.6 (p. 77). The mirror lies face up on the floor; you (a labelled eye) hold the torch straight
   down: the light goes straight back up to the ceiling, right above the mirror. Question: if the torch moves to the left,
   where will the spot go? Pause; then the torch tilts to 25° and the spot moves to the right, 2.8 × tan 25° = 1.31 m. */
part('s05_p02', { scene: 5, label: '৫খ', title: "চিত্র ৯.৬: মেঝের আয়নায় টর্চ",
  screen: "3D ঘর, মেঝেতে আয়না মুখ ওপরে; বাইরে থেকে দেখা \"তুমি\" চিহ্নিত চোখ আর টর্চ ধরা হাত। টর্চ সোজা নিচে: আলো সোজা আয়নায় পড়ে সোজা ওপরে ছাদে ফেরে, দাগ ঠিক আয়নার ওপরে। প্রশ্ন, বিরতি। তারপর টর্চ বাঁ দিকে সরে কাত হয়, ছাদের দাগ ডানে সরে যায়।" }, [
  { c: "এবার চিত্র ৯.৬-এর কাজ। মেঝেতে একটা আয়না রাখো, মুখ ওপরের দিকে।" },
  { c: "টর্চের আলো সোজা করে আয়নায় ফেলো। আলো সোজা ফিরে গিয়ে ঠিক ওপরে ছাদে পড়ে।" },
  { c: "টর্চটা বাঁ দিকে সরালে, ছাদের দাগ কোন দিকে যাবে? ভাবো।", d: 5.6 },
  { c: "দাগটা সরে গেল ডান দিকে! আলো কোণ করে পড়লে, কোণ করেই ফেরে।" }
], function (t, S) {
  const th = 25 * ease(S.P(3, 0.0, 0.4)), inP = ease(S.P(1, 0.05, 0.4)), outP = ease(S.P(1, 0.4, 0.7));
  const P = W3.frame({ cam: C9B.fmCenter(), t, dim: 0.75, sunK: 0, bg: '#05070d', fm: { th, inP: t >= S.A(1) ? inP : 0, outP, spot: outP >= 1 ? 1 : 0 }, hands: [fmHand(th)] });
  let s = '', u = '';
  const R = FM.R;
  u += `<div class="abs" style="left:50px;top:150px;opacity:${S.P(0, 0, 0.2).toFixed(2)}"><span class="fig">চিত্র ৯.৬</span></div>`;
  { const [x, y] = P(R.M[0], 0.02, R.M[2]); u += lab(x - 200, y - 10, 'আয়না', 'name', S.P(0, 0.2, 0.35)); }
  { const [hx, hy] = P(...R.L); const ob = observer(Math.max(150, hx - 60), hy - 230, 'তুমি', S.P(0, 0.4, 0.6)); s += ob.svg; u += ob.ui; }
  if (outP >= 1) { const [x, y] = P(R.C[0], FM.H, R.C[2]); u += lab(x, y + 70, 'ছাদে দাগ', 'move', t < S.A(3) ? S.P(1, 0.7, 0.85) : S.P(3, 0.4, 0.55)); }
  return { gl: true, svg: s, ui: u };
});
