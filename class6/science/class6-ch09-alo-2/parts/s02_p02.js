/* ২খ: আপতন, আপতিত রশ্মি, প্রতিফলিত রশ্মি. The fig 9.6 room: your hand holds the torch at 35° from the normal; the
   incoming ray is drawn to the mirror (আপতন), then the reflected ray to the ceiling. Same geometry as ৫গ (fmRay). */
part('s02_p02', { scene: 2, label: '২খ', title: "আপতন, আপতিত ও প্রতিফলিত রশ্মি",
  screen: "3D ঘর, মেঝেতে আয়না। তোমার হাতের টর্চ থেকে আলোর রশ্মি আয়না পর্যন্ত আঁকা হয়: শব্দ-কার্ড আপতন; লেবেল \"আপতিত রশ্মি\"। তারপর আয়না থেকে ছাদ পর্যন্ত ফেরা রশ্মি: লেবেল \"প্রতিফলিত রশ্মি\"।" }, [
  { c: "আলো কোনো তলে এসে পড়াকে বলে আপতন।" },
  { c: "যে রশ্মি এসে পড়ে, তার নাম আপতিত রশ্মি।" },
  { c: "আর যে রশ্মি বাধা পেয়ে ফিরে যায়, তার নাম প্রতিফলিত রশ্মি।" }
], function (t, S) {
  const th = 35, inP = ease(S.P(0, 0.05, 0.5)), outP = ease(S.P(2, 0.05, 0.45));
  const P = W3.frame({ cam: C9B.fmSide(), t, dim: 0.75, sunK: 0, bg: '#05070d', fm: { th, inP, outP, spot: outP >= 1 ? 1 : 0 }, hands: [fmHand(th)] });
  let s = '', u = '';
  const R = FM.R, mid = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  { const [x, y] = P(...mid(R.L, R.M, 0.45)); u += lab(x + 200, y + 10, 'আপতিত রশ্মি', 'move', S.P(1, 0.2, 0.35)); }
  { const [x, y] = P(...mid(R.M, R.C, 0.4)); u += lab(x + 230, y, 'প্রতিফলিত রশ্মি', 'move', S.P(2, 0.5, 0.65)); }
  { const [x, y] = P(R.M[0], 0.02, R.M[2]); u += lab(x - 190, y - 20, 'আয়না', 'name', S.P(0, 0, 0.15)); }
  u += termCard('আপতন', 'Incidence', S.P(0, 0.62, 0.75), 1 - S.P(1, 0, 0.1), 1400, 450, 0.9);
  return { gl: true, svg: s, ui: u };
});
