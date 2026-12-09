/* ৪ক: the question, a guess, and its name */
part('s04_p01', { scene: 4, label: '৪ক', first: true, title: "অনুমিত সিদ্ধান্ত",
  screen: "টেবিলে দুই গ্লাস পানি। প্রশ্ন-কার্ড: চিনি তাড়াতাড়ি গলে কীসে, গরম পানিতে না নাড়লে? থামা। তারপর অনুমানের কার্ড, টার্ম কার্ড অনুমিত সিদ্ধান্ত / Hypothesis।" }, [
  { c: "আবার সেই শরবতের প্রশ্নে ফিরি। চিনি তাড়াতাড়ি গলে কীসে? গরম পানিতে, না নাড়লে?", d: 7.5 },
  { c: "ধরো, তুমি একটা উত্তর আন্দাজ করলে: গরম পানিতে চিনি তাড়াতাড়ি গলে।" },
  { c: "পরীক্ষার আগে এমন আন্দাজকে বলে অনুমিত সিদ্ধান্ত।" }
], function (t, S) {
  const P = W3.frame({ cam: C1.table(0), k1: twoGlasses(t) });
  let s = '', u = '';
  u += card('চিনি তাড়াতাড়ি গলে কীসে?<br>গরম পানিতে, না নাড়লে?', S.P(0, 0.15, 0.3), t < S.A(1) ? 1 : 0, 140, 1150, 60);
  if (t >= S.A(1)) u += `<div class="abs" style="left:0;width:1920px;top:150px;display:flex;justify-content:center;opacity:${S.P(1, 0.05, 0.2).toFixed(2)}"><div class="qcard" style="font-size:58px;padding:30px 44px 22px;opacity:${t >= S.A(2) ? 0.5 : 1}">আন্দাজ: <span style="color:#c0392b">গরম</span> পানিতে চিনি তাড়াতাড়ি গলে</div></div>`;
  if (t >= S.A(2)) u += termCardW('অনুমিত সিদ্ধান্ত', 'Hypothesis', S.P(2, 0.35, 0.55), 1, 960, 600, 0.85);
  return { gl: true, svg: s, ui: u };
});
