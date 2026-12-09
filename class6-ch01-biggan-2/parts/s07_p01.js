/* ৭ক: units around us, then a question with its answer */
part('s07_p01', { scene: 7, first: true, last: true, label: '৭ক', title: "চারপাশে একক",
  screen: "দ্রুত দৃশ্য: টেবিলে ওষুধের বাক্স '৫০০ মিগ্রা' (গোলাপি লেবেল মিলিগ্রাম); মহাসড়কের কিলোমিটার ফলক (সবুজ কিলোমিটার); স্টপওয়াচ ঘুরছে (নীল সেকেন্ড)। তারপর প্রশ্ন-কার্ড, বিরতি, উত্তর কিলোগ্রাম।" }, [
  { c: "চারপাশে দেখো। ওষুধের বড়ির ভর লেখা থাকে মিলিগ্রামে।" },
  { c: "বাসে যাওয়ার পথ মাপি কিলোমিটারে, আর দৌড়ের সময় সেকেন্ডে।" },
  { c: "বলো তো, তোমার নিজের ভর কোন এককে বলবে?", d: 5.0 },
  { c: "কিলোগ্রামে।" }
], function (t, S) {
  const tag = (w, k, p) => `<div class="abs" style="left:0;width:1920px;top:170px;display:flex;justify-content:center;opacity:${cl(p).toFixed(2)}">${chip2(w, k, 66)}</div>`;
  if (t < S.A(1)) { W3.frame({ cam: C2.table(0.0, 0.14, 0.36, 30), k1: {}, v2: { med: [0, 0] } }); return { gl: true, ui: tag('মিলিগ্রাম', 'p', S.P(0, 0.4, 0.55)) }; }
  if (t < S.A(1) + (S.A(2) - S.A(1)) * 0.55) { W3.frame({ cam: C2.km(), v2: { km: true } }); return { gl: true, ui: tag('কিলোমিটার', 'g', S.P(1, 0.2, 0.35)) }; }
  if (t < S.A(2)) { let s = bg2(); return { svg: s, ui: phoneWatch(960, 560, (t - S.A(1)) * 7, true, 1) + tag('সেকেন্ড', 'b', 1) }; }
  let s = bg2(), u = card('তোমার নিজের ভর কোন এককে বলবে?', S.P(2, 0.05, 0.2), 1, 260, 1100, 58);
  if (t >= S.A(3)) u += `<div class="abs" style="left:0;width:1920px;top:520px;display:flex;justify-content:center">${chip2('কিলোগ্রাম', 'p', 80)}</div>`;
  return { svg: s, ui: u };
});
