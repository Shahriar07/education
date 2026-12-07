/* ৭খ: চিত্র ৬.৩ in motion: the syringe presses radioactive phosphorus (³²P) into the soil; the plant takes it up the stem into the
   leaf (yellow dots); the probe near the leaf sends to the meter and its needle rises. Only the needed part of the plant is drawn. */
part('s07_p02', { scene: 7, label: '৭খ', title: "চিত্র ৬.৩: কৃষিতে আইসোটোপ",
  screen: "পরীক্ষাগারের বেঞ্চ, পাশ থেকে: মাটির টবে মাটি, একটি কাণ্ডের গোড়া (ওপরে ফ্রেমের বাইরে চলে গেছে) আর একটি পাতা; মাটিতে কাত হয়ে ঢোকানো সিরিঞ্জের প্লাঞ্জার নিজে নেমে হলুদ তরল (³²P) মাটিতে দেয়। হলুদ বিন্দু কাণ্ড বেয়ে পাতায় ওঠে। পাতার দিকে তাক করা প্রোব, তার দিয়ে হলুদ ডায়াল মিটার; ক্যামেরা ডানে প্যান করে মিটারে জুম, কাঁটা ওঠে। শেষে নামের কার্ড: সার কতটা লাগবে; পতঙ্গ নিয়ন্ত্রণ।" }, [
  { c: "কৃষিতে, সিরিঞ্জ দিয়ে টবের মাটিতে তেজস্ক্রিয় ফসফরাস দেওয়া হলো।" },
  { c: "গাছ মাটি থেকে তা টেনে নেয়। কাণ্ড বেয়ে তা পৌঁছে যায় পাতায়।" },
  { c: "পাতার কাছে রাখা যন্ত্রের কাঁটা উঠে যায়। এভাবে জানা যায়, কখন কোন সার কী পরিমাণ লাগবে।" },
  { c: "তেজস্ক্রিয় রশ্মি দিয়ে ক্ষতিকর পতঙ্গও নিয়ন্ত্রণ করা যায়।" }
], function (t, S) {
  const press = ease(S.P(0, 0.4, 0.8)), rise = t >= S.A(1) ? ease(S.P(1, 0, 0.9)) : 0, needle = t >= S.A(2) ? ease(S.P(2, 0.05, 0.4)) : 0;
  let cam;
  if (t < S.A(2)) cam = W3.mix(CV81.ag(-0.2, 1.0, 0.3, 40), CV81.ag(-0.15, 0.7, 0.25, 40), ease(S.P(0, 0, 1)));
  else if (t < S.A(3)) cam = S.P(2) < 0.5 ? W3.mix(CV81.ag(-0.15, 0.7, 0.25, 40), CV81.agMeter(0.4), ease(S.P(2, 0, 0.4))) : W3.mix(CV81.agMeter(0.4), CV81.ag(0.05, 1.05, 0.3, 42), ease(S.P(2, 0.75, 1)));
  else cam = CV81.ag(0.05, 1.05, 0.3, 42);
  const P = W3.frame({ cam, v81: { ag: { press, rise, needle } } });
  let u = '', s = '';
  const A = [Q8.AG.X - 0.2, Q8.AG.TY, Q8.AG.TZ];
  if (t < S.A(2)) { const [sx, sy] = P(A[0] - 0.07, A[1] + 0.2, A[2] + 0.03); u += labK(sx - 120, sy, 'সিরিঞ্জ: ³²P', 'y', S.P(0, 0.15, 0.25), 44);
    const [px, py] = P(A[0], A[1] + 0.08, A[2] + 0.1); u += labK(px - 40, py + 40, 'টবের মাটি', 'w', S.P(0, 0.25, 0.35), 42);
    if (t >= S.A(1)) { const [lx, ly] = P(A[0] + 0.11, A[1] + V81.leafY + 0.06, A[2] + 0.04); u += labK(lx + 120, ly - 50, 'পাতা', 'g', S.P(1, 0.6, 0.7), 44); const [kx, ky] = P(A[0], A[1] + 0.22, A[2]); u += labK(kx - 130, ky, 'কাণ্ড', 'g', S.P(1, 0.2, 0.3), 44); } }
  if (t >= S.A(2) && t < S.A(3)) { const [mx, my] = P(Q8.AG.X + 0.48, Q8.AG.TY + 0.16, Q8.AG.TZ); u += labK(mx, my - 40, 'কাঁটা উঠছে', 'y', S.P(2, 0.3, 0.4) * (1 - S.P(2, 0.75, 0.8)), 46);
    u += labK(960, 190, 'কোন সার কতটা লাগবে', 'g', S.P(2, 0.7, 0.8), 48); }
  if (t >= S.A(3)) u += labK(960, 190, 'পতঙ্গ নিয়ন্ত্রণ', 'y', S.P(3, 0.1, 0.25), 50);
  u += `<div class="abs" style="left:1560px;top:150px"><span class="fig">চিত্র ৬.৩</span></div>`;
  return { gl: true, svg: s, ui: u };
});
