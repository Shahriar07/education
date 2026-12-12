/* ৮খ: the result: an hour later the candle is much shorter; only a little wax on the plate. Where did the rest go? Comment. */
part('s08_p02', { scene: 8, label: '৮খ', last: true, title: "নিজে করো: ফল",
  screen: "একই টেবিল, সময় এগোয় (০ → ১ ঘণ্টা): মোম ১২ সেমি থেকে ৮.৫ সেমি, থালায় অল্প মোম জমে। প্রশ্ন-কার্ড: বাকি মোমটা কোথায় গেল? উত্তরটা কমেন্টে লিখে জানাও।" }, [
  { c: "এক ঘণ্টা পরে দেখো, মোম অনেক ছোট হয়েছে। কিন্তু থালায় পড়েছে অল্প একটু।" },
  { c: "তাহলে বাকি মোমটা কোথায় গেল? উত্তরটা কমেন্টে লিখে জানাও।" }
], function (t, S) {
  let s = '', u = '';
  const g = S.P(0, 0.05, 0.6);
  const P = W3.frame({ cam: CV88.vroom([-0.22, 0.98, 0.1], [-0.22, 0.82, -0.5], 36), v88: { vroom: { h: 0.12 - 0.035 * g, lit: true, t, drips: 0.3 + 0.2 * g, shelf: false, amb: 0.75 } } });
  u += labK(1500, 220, `${BN(Math.round(g * 10) / 10)} ঘণ্টা পরে`, 'w', S.P(0, 0, 0.1), 46);
  if (t >= S.A(1)) u += card(`<div style="font-size:54px">বাকি মোমটা কোথায় গেল?<br><span style="font-size:44px">উত্তরটা কমেন্টে লিখে জানাও</span></div>`, S.P(1, 0, 0.15), 1, 700, 1150, 54);
  return { gl: true, svg: s, ui: u };
});
