/* ৫গ: fig 9.6 and fig 9.7 side by side, on one clock. The torch tilts until the light meets the floor mirror at 30° from
   the normal; the normal is drawn; the angle of incidence (30°) and then the angle of reflection (30°) grow in the
   diagram; the rule is built term by term. The 3D room and the diagram both take the angle th(t).
   Physics: r = d - 2 (d.n) n with n = up; the ceiling spot is 2.8 × tan th to the right of the point above the mirror. */
part('s05_p03', { scene: 5, label: '৫গ', title: "চিত্র ৯.৬ ও ৯.৭: আপতন কোণ = প্রতিফলন কোণ",
  screen: "বাঁয়ে 3D ঘর (চিত্র ৯.৬): মেঝেতে আয়না মুখ ওপরে, তোমার ডান হাতে টর্চ; টর্চ কাত হয়ে আলো আয়নায় ৩০° কোণে পড়ে, ফিরে ছাদে দাগ ফেলে। ডানে নেভি প্যানেলে চিত্র ৯.৭, একই কোণে: আয়না, আপতিত ও প্রতিফলিত রশ্মি; অভিলম্ব আঁকা হয় (সাদা ড্যাশ), আপতন কোণ (আকাশি) ০ থেকে ৩০° গোনে, প্রশ্ন, তারপর প্রতিফলন কোণ (গোলাপি) ৩০°; ওপরে সূত্র ধাপে ধাপে: আপতন কোণ = প্রতিফলন কোণ। শব্দ-কার্ড: অভিলম্ব, আপতন কোণ, প্রতিফলন কোণ।" }, [
  { c: "এবার টর্চটা কাত করে ধরো।" },
  { c: "আলো যেখানে পড়ে, সেখানে আয়নার ওপর একটা খাড়া রেখা কল্পনা করো। এর নাম অভিলম্ব।" },
  { c: "আসা আলো অভিলম্বের সাথে কোণ করেছে ৩০ ডিগ্রি। এটা আপতন কোণ।" },
  { c: "ফেরা আলো অভিলম্বের সাথে কত ডিগ্রি কোণ করবে? একটু ভাবো।", d: 4.6 },
  { c: "দেখো, ফেরা আলোর কোণটাও মাপি: এটাও ৩০ ডিগ্রি! এর নাম প্রতিফলন কোণ।" },
  { c: "তাহলে, আপতন কোণ সমান প্রতিফলন কোণ।" }
], function (t, S) {
  const TH = 30, th = TH * ease(S.P(0, 0.1, 0.95));
  const P = W3.frame({ cam: C9B.fmSide(), t, dim: 0.75, sunK: 0, bg: '#05070d', fm: { th }, hands: [fmHand(th)] });   // night indoors: no sunlight, so no sun shadows in the room
  let s = '', u = '';
  /* the 3D side: the normal over the mirror point, and the first labels */
  const R = FM.R, nP = ease(S.P(1, 0.15, 0.5));
  if (nP > 0) s += path3(P, [R.M, [R.M[0], R.M[1] + 0.9 * nP, R.M[2]]], '#ffffff', 7, '20 14', t < S.A(5) ? 1 : 0.6);
  const l0 = Math.min(S.P(0, 0.1, 0.3), 1 - S.P(1, 0, 0.25));
  { const [mx, my] = P(R.M[0], 0.02, R.M[2]); u += lab(mx - 190, my - 20, 'আয়না', 'name', l0); }
  { const [hx, hy] = P(...R.L); const ob = observer(Math.max(150, hx - 40), hy - 260, 'তুমি', l0); s += ob.svg; u += ob.ui; }   // where you are: above your hand (people are never drawn)
  u += S.P(0, 0, 0.2) > 0 ? `<div class="abs" style="left:50px;top:150px;opacity:${S.P(0, 0, 0.2).toFixed(2)}"><span class="fig">চিত্র ৯.৬ ও ৯.৭</span></div>` : '';
  /* the diagram, on the same clock */
  const d = fig97({ th, panel: S.P(0, 0, 0.25), inP: 1, outP: 1,
    normal: ease(S.P(1, 0.15, 0.5)), labN: S.P(1, 0.4, 0.55),
    angI: ease(S.P(2, 0.02, 0.38)), labI: S.P(2, 0, 0.12), valI: t >= S.A(2) ? TH * ease(S.P(2, 0.02, 0.38)) : undefined,
    ask: t >= S.A(3) && t < S.A(4) ? 0.8 + 0.2 * Math.sin((t - S.A(3)) * 5) : 0, labR: t >= S.A(3) ? 1 : 0,
    angR: ease(S.P(4, 0.02, 0.36)), valR: t >= S.A(4) ? TH * ease(S.P(4, 0.02, 0.36)) : undefined,
    eq: [S.P(5, 0.15, 0.3), S.P(5, 0.45, 0.55), S.P(5, 0.65, 0.8)] });
  s += d.svg; u += d.ui;
  /* term cards over the 3D side, after the thing is seen */
  u += termCard('অভিলম্ব', 'Normal', S.P(1, 0.62, 0.75), 1 - S.P(2, 0, 0.12), 530, 700, 0.85);
  u += termCard('আপতন কোণ', 'Angle of incidence', S.P(2, 0.6, 0.72), 1 - S.P(3, 0, 0.12), 530, 700, 0.85);
  u += termCard('প্রতিফলন কোণ', 'Angle of reflection', S.P(4, 0.66, 0.76), 1 - S.P(5, 0, 0.12), 530, 700, 0.85);
  return { gl: true, svg: s, ui: u };
});
