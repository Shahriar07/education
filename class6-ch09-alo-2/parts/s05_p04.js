/* ৫ঘ: three more angles with fig 9.7 beside the room, on one clock: 0°, 20° and 45°. Each new angle is reached before the
   narration says it (rule 08, 7). Ceiling spot from the point above the mirror: 2.8 × tan θ = 0, 1.02 and 2.80 m. */
part('s05_p04', { scene: 5, label: '৫ঘ', title: "চিত্র ৯.৬ ও ৯.৭: আরও তিন কোণে",
  screen: "বাঁয়ে 3D ঘর, ডানে চিত্র ৯.৭-এর প্যানেল, দুটো একই কোণে চলে। টর্চ সোজা: দুই কোণই ০°। তারপর টর্চ কাত হয়ে ২০°: দুই কোণই ২০°। তারপর ৪৫°: দুই কোণই ৪৫°, ছাদের দাগ আরও ডানে। ওপরে সূত্র: আপতন কোণ = প্রতিফলন কোণ।" }, [
  { c: "অন্য কোণেও একই নিয়ম। আলো সোজা পড়লে, আপতন কোণ শূন্য, প্রতিফলন কোণও শূন্য।", d: 7.4 },
  { c: "এবার টর্চ কাত করি। ২০ ডিগ্রিতে পড়লে, ফেরেও ২০ ডিগ্রিতে।" },
  { c: "আরও একটু কাত করে দেখি। ৪৫ ডিগ্রিতে পড়লে, ফেরেও ৪৫ ডিগ্রিতে। যে কোণে পড়ে, সে কোণেই ফেরে।", d: 8.6 }
], function (t, S) {
  const th = t < S.A(1) ? 30 * (1 - ease(S.P(0, 0.05, 0.35))) : t < S.A(2) ? 20 * ease(S.P(1, 0.0, 0.3)) : 20 + 25 * ease(S.P(2, 0.0, 0.26));
  const P = W3.frame({ cam: C9B.fmSide(), t, dim: 0.75, sunK: 0, bg: '#05070d', fm: { th }, hands: [fmHand(th)] });
  let s = '', u = '';
  const R = FM.R;
  s += path3(P, [R.M, [R.M[0], R.M[1] + 0.9, R.M[2]]], '#ffffff', 7, '20 14', 1);
  u += `<div class="abs" style="left:50px;top:150px"><span class="fig">চিত্র ৯.৬ ও ৯.৭</span></div>`;
  const d = fig97({ th, panel: 1, inP: 1, outP: 1, normal: 1, labN: 1, angI: 1, angR: 1, labI: 1, labR: 1, valI: th, valR: th, eq: [1, 1, 1] });
  s += d.svg; u += d.ui;
  return { gl: true, svg: s, ui: u };
});
