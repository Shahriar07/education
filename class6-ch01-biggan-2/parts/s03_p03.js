/* ৩গ: SI and its seven units */
part('s03_p03', { scene: 3, label: '৩গ', title: "এসআই পদ্ধতি",
  screen: "টার্ম কার্ড এসআই পদ্ধতি / International System of Units; তারপর সাত সারির সারণি: রাশি → একক, দৈর্ঘ্য মিটার (সবুজ), ভর কিলোগ্রাম (গোলাপি), সময় সেকেন্ড (নীল), বাকিগুলো সাদা।" }, [
  { c: "তাই উনিশশো ষাট সাল থেকে সব দেশে একটা সাধারণ পদ্ধতি চালু হলো, এর নাম এসআই পদ্ধতি।" },
  { c: "এতে দৈর্ঘ্যের একক মিটার, ভরের কিলোগ্রাম, সময়ের সেকেন্ড, তাপমাত্রার কেলভিন," },
  { c: "বিদ্যুৎ প্রবাহের অ্যাম্পিয়ার, আলোক ঔজ্জ্বল্যের ক্যান্ডেলা, আর পদার্থের পরিমাণের মোল।" }
], function (t, S) {
  let s = bg2(), u = '';
  u += termK('এসআই পদ্ধতি', 'International System of Units', S.P(0, 0.3, 0.5), t < S.A(1) ? 1 : 1 - S.P(1, 0, 0.1), 960, 420, 0.85);
  if (t >= S.A(1)) {
    const R = SEVEN;
    u += panel(300, 150, 1320, 720, S.P(1, 0, 0.1));
    R.forEach(([q, un, k], i) => { const p = i < 4 ? S.P(1, 0.05 + i * 0.22, 0.15 + i * 0.22) : S.P(2, (i - 4) * 0.3, 0.1 + (i - 4) * 0.3); if (p <= 0) return;
      u += `<div class="abs" style="left:340px;top:${175 + i * 96}px;width:1240px;display:flex;align-items:center;gap:30px;opacity:${cl(p * 2).toFixed(2)}"><span style="width:520px;text-align:right;font-size:46px;font-weight:700;color:${K2C[k].t}">${q}</span><span style="font-size:46px;color:#55607a">→</span>${chip2(un, k, 44)}</div>`; });
  }
  return { svg: s, ui: u };
});
