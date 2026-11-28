/* ৬ঘ: fig 9.10, the answer. 45° in, 45° out at M: the light turns down; at N it turns again and leaves through B into the
   eye; traced back along NB (dashed) it gives I behind the wall PQ, as far from the eye as the light travelled. */
part('s06_p04', { scene: 6, label: '৬ঘ', title: "ঘটনা ৩: চিত্র ৯.১০, পেরিস্কোপ (উত্তর)",
  screen: "একই চিত্র ৯.১০, M-এ দুই পাশে ৪৫°। আলো M থেকে নিচে নামে, N-এ আবার ঘুরে B দিয়ে চোখে ঢোকে। চোখ থেকে NB বরাবর পেছনে সাদা ড্যাশ, দেয়ালের ওপারে I বিন্দু। শব্দ-কার্ড: পেরিস্কোপ।" }, [
  { c: "৪৫ ডিগ্রিতে পড়ে, ৪৫ ডিগ্রিতে ফেরে, তাই আলো ঘুরে নিচে নামে। দর্পণ N-এ আবার ঘুরে, B দিয়ে চোখে ঢোকে।", d: 9.0 },
  { c: "চোখ দেখে আলো NB বরাবর আসছে। তাই দেয়ালের ওপারে, I বিন্দুতে, O-এর প্রতিবিম্ব দেখে।", d: 7.4 }
], function (t, S) {
  let s = bg(NAVY), u = '';
  s += `<circle cx="120" cy="190" r="50" fill="${Y}"/>`; u += `<div class="abs" style="left:70px;top:150px;width:100px;text-align:center;font-size:62px;font-weight:700;color:#0f1b3d">৩</div>`;
  u += `<div class="abs" style="left:200px;top:160px"><span class="fig">চিত্র ৯.১০</span></div>`;
  const leg1 = 620 / 1430, p = leg1 + (1 - leg1) * ease(S.P(0, 0.2, 0.85));
  const d = fig910({ p, ang: 1, back: ease(S.P(1, 0.1, 0.55)), I: S.P(1, 0.5, 0.65) });
  s += d.svg; u += d.ui;
  u += termCard('পেরিস্কোপ', 'Periscope', S.P(1, 0.72, 0.82), 1, 520, 560, 0.75);
  return { svg: s, ui: u };
});
