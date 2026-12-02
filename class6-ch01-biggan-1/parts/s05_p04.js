/* ৫ঘ: steps 3 and 4: the guess and the plan */
part('s05_p04', { scene: 5, label: '৫ঘ', title: "পরীক্ষা: ধাপ ৩–৪",
  screen: "টেবিলে দুটি খালি গ্লাস, মাপের কাপ, মোবাইলের স্টপওয়াচ। ধাপ ৩ অনুমিত সিদ্ধান্তের কার্ড। ধাপ ৪ পরিকল্পনার তালিকা: তিনটি 'একই' সারি (সবুজ টিক), একটি 'আলাদা' সারি (চলক, লাল-নীল), উপকরণ। ডানে ছোট প্রবাহচিত্র।" }, [
  { c: "ধাপ তিন, অনুমিত সিদ্ধান্ত: গরম পানিতে চিনি তাড়াতাড়ি গলে।" },
  { c: "ধাপ চার, পরিকল্পনা। একই রকম দুটো গ্লাস, দুটোতেই দুশো মিলি পানি, এক চা-চামচ করে চিনি, কোনোটাই নাড়া হবে না।" },
  { c: "শুধু পানির তাপমাত্রা আলাদা। সময় মাপতে লাগবে মোবাইলের স্টপওয়াচ আর খাতা।" }
], function (t, S) {
  const k1 = twoGlasses(t, undefined, undefined, { jug: { x: 0.0, z: -0.14, h: JUG.H200 } }); k1.glasses[1].h = 0; k1.glasses[2].h = 0;
  const P = W3.frame({ cam: C1.table(0.12), k1 });
  let s = '', u = '';
  const st = t < S.A(1) ? 3 : 4;
  u += stepTag(st, st === 3 ? 'অনুমিত সিদ্ধান্ত' : 'পরীক্ষার পরিকল্পনা', 1);
  u += flowMini(st === 3 ? [2] : [3], st - 1);
  if (t < S.A(1)) u += `<div class="abs" style="left:60px;top:270px;width:1100px;opacity:${S.P(0, 0.3, 0.45).toFixed(2)}"><div class="qcard" style="font-size:52px;padding:26px 34px 18px">অনুমান: <span style="color:#c0392b">গরম</span> পানিতে চিনি তাড়াতাড়ি গলে</div></div>`;
  else {
    const rows = [['✓', '#2a9d5c', 'একই রকম দুটো গ্লাস', 1, 0.15], ['✓', '#2a9d5c', 'দুটোতেই ২০০ মিলি পানি', 1, 0.35], ['✓', '#2a9d5c', 'এক চা-চামচ চিনি, নাড়া নয়', 1, 0.6],
      ['!', '#c0392b', `শুধু আলাদা: <span style="color:${Q1.cold}">ঠান্ডা</span> / <span style="color:${Q1.warm}">গরম</span> পানি`, 2, 0.05], ['⏱', '#2e86de', 'উপকরণ: স্টপওয়াচ, খাতা', 2, 0.5]];
    rows.forEach(([ic, c, w, sg, a], i) => { const p = S.P(sg, a, a + 0.15); if (p <= 0) return;
      u += `<div class="abs" style="left:60px;top:${240 + i * 118}px;width:1060px;opacity:${p.toFixed(2)}"><div class="rrow" style="position:static;width:auto;font-size:46px;padding:14px 28px 10px;${sg === 2 && i === 3 ? 'border-color:#FF8FD0' : ''}"><div class="num" style="width:60px;height:60px;font-size:38px;background:${c};color:#fff">${ic}</div>${w}</div></div>`; });
    if (t >= S.A(2)) u += phoneWatch(1300, 640, 0, false, S.P(2, 0.55, 0.7));
  }
  return { gl: true, svg: s, ui: u };
});
