/* ৯গ: chapter 6 ends; the ladder again with the faint fourth step "next class: bonds and formulas of compounds"; then the next video card:
   class 8 chapter 7, পৃথিবী ও মহাকর্ষ. */
part('s09_p03', { scene: 9, label: '৯গ', last: true, title: "পরের ভিডিও",
  screen: "নেভি পর্দায় ১খ-এর সিঁড়ি, তিনটি ধাপ জ্বলে; চতুর্থ ধাপ ফিকে ড্যাশ দাগে: \"পরের ক্লাসে: বন্ধন, যৌগের সংকেত\"। তারপর হলুদ \"পরের ভিডিও\" কার্ড: অষ্টম শ্রেণি, অধ্যায় ৭: পৃথিবী ও মহাকর্ষ।" }, [
  { c: "পরমাণুর গঠন অধ্যায় এখানেই শেষ। পরমাণু কীভাবে বন্ধনে জোড়া লাগে, তা পরের ক্লাসে আরও জানবে।" },
  { c: "পরের ভিডিওতে নতুন অধ্যায়: পৃথিবী ও মহাকর্ষ।" }
], function (t, S) {
  let s = bg2(), u = '';
  u += ladder(60, 940, 3, -1, 1, S.P(0, 0.5, 0.75), 1 - (t >= S.A(1) ? S.P(1, 0, 0.1) : 0));   /* the ladder goes before the card comes, so nothing lies on top of it */
  if (t >= S.A(1)) u += `<div class="abs" style="left:460px;top:260px;width:1000px;opacity:${S.P(1, 0.1, 0.25).toFixed(2)};transform:scale(${back(S.P(1, 0.1, 0.25)).toFixed(3)})"><div style="background:${Y};border:6px solid #fff;border-radius:40px;padding:30px 40px 24px;text-align:center;color:#1a1a2e">` +
    `<div style="font-weight:700;font-size:56px">পরের ভিডিও</div><div style="font-weight:600;font-size:46px;margin-top:8px">অষ্টম শ্রেণি · অধ্যায় ৭</div><div style="font-weight:700;font-size:72px;line-height:1.3;margin-top:6px">পৃথিবী ও মহাকর্ষ</div></div></div>`;
  return { svg: s, ui: u };
});
