/* ৫ছ: step 6: analysis and decision: accept (and what reject would have meant) */
part('s05_p07', { scene: 5, label: '৫ছ', title: "পরীক্ষা: ধাপ ৬",
  screen: "সময়ের দণ্ড দুটি থেকে যায়। কার্ড: পার্থক্য শুধু তাপমাত্রা, অনুমান গ্রহণ (সবুজ টিক)। ছোট কার্ড: সময় সমান হলে বর্জন, নতুন অনুমান। ছোট প্রবাহচিত্রে ৬ ও ৭ জ্বলে।" }, [
  { c: "ধাপ ছয়, বিশ্লেষণ ও সিদ্ধান্ত। পার্থক্য ছিল শুধু তাপমাত্রায়, তাই অনুমানটা ঠিক। অনুমান গ্রহণ।" },
  { c: "দুটো সময় সমান হলে অনুমানটা বর্জন করে নতুন অনুমান করতাম।" }
], function (t, S) {
  const P = W3.frame({ cam: C1.tableLow(0.12), k1: twoGlasses(t, 0, 0) });
  const L = twoLabels(P, t);
  let s = L.svg, u = L.ui + stepTag(6, 'বিশ্লেষণ ও সিদ্ধান্ত', 1) + flowMini([5, 6], 5);
  const X0 = 300, PX = 230;
  u += `<div class="abs" style="left:60px;top:250px;width:1320px;height:230px;background:rgba(15,27,61,.88);border:3px solid #33488c;border-radius:30px;opacity:.75"></div>`;
  u += `<div class="abs" style="left:90px;top:282px;color:${Q1.cold};font-size:44px;font-weight:700">ঠান্ডা</div><div class="abs" style="left:90px;top:382px;color:${Q1.warm};font-size:44px;font-weight:700">গরম</div>`;
  u += `<div class="abs" style="left:${X0}px;top:290px;width:${4 * PX}px;height:52px;border-radius:12px;background:${Q1.time};opacity:.75"></div><div class="abs" style="left:${X0}px;top:390px;width:${PX}px;height:52px;border-radius:12px;background:${Q1.time};opacity:.75"></div>`;
  u += `<div class="abs" style="left:60px;top:520px;width:1000px;opacity:${S.P(0, 0.55, 0.7).toFixed(2)}"><div class="qcard" style="font-size:52px;padding:24px 30px 16px;text-align:left">✅ অনুমান <span style="color:#2a9d5c">গ্রহণ</span></div></div>`;
  if (t >= S.A(1)) u += `<div class="abs" style="left:60px;top:680px;width:1000px;opacity:${S.P(1, 0.1, 0.25).toFixed(2)}"><div class="qcard" style="font-size:44px;padding:20px 30px 14px;text-align:left;background:#e8edf6">সময় সমান হলে: অনুমান <span style="color:#c0392b">বর্জন</span>, নতুন অনুমান</div></div>`;
  return { gl: true, svg: s, ui: u };
});
