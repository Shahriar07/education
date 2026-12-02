/* ৫জ: step 7: publish; the opening puzzle asked again in full, and answered */
part('s05_p08', { scene: 5, label: '৫জ', last: true, title: "পরীক্ষা: ধাপ ৭",
  screen: "স্কুলের বারান্দার দেয়ালে দেয়ালপত্রিকা: প্রশ্ন, অনুমান, ফল, সিদ্ধান্ত। ছোট প্রবাহচিত্রে ৮ জ্বলে। শেষে টেবিলে শরবতের গ্লাস, প্রশ্ন আবার, উত্তর-কার্ড।" }, [
  { c: "ধাপ সাত, ফল প্রকাশ। স্কুলের দেয়ালপত্রিকায় লিখে সবাইকে জানাই।" },
  { c: "তাহলে শরবতে চিনি তলায় জমে থাকে কেন? কারণ শরবতের পানি ঠান্ডা, আর ঠান্ডা পানিতে চিনি ধীরে গলে।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(1)) {
    W3.frame({ cam: C1.wall(), ver: {} });
    u += stepTag(7, 'ফল প্রকাশ', 1) + flowMini([7], 7) + lab(700, 905, 'দেয়ালপত্রিকা', 'name', S.P(0, 0.3, 0.45));
    return { gl: true, svg: s, ui: u };
  }
  const P = W3.frame({ cam: C1.glass(-0.11), k1: { glasses: [{ x: -0.11, z: 0, h: 0.105, sugar: 1 }] } });
  u += card('শরবতে চিনি তলায় জমে থাকে কেন?', S.P(1, 0.0, 0.15), 1, 150, 1100, 56);
  u += `<div class="abs" style="left:0;width:1920px;top:330px;display:flex;justify-content:center;opacity:${S.P(1, 0.45, 0.6).toFixed(2)}"><div class="qcard" style="font-size:52px;padding:24px 36px 18px;background:#e9f7ec">কারণ শরবতের পানি <span style="color:#1f6fa8">ঠান্ডা</span>, ঠান্ডা পানিতে চিনি ধীরে গলে</div></div>`;
  return { gl: true, svg: s, ui: u };
});
