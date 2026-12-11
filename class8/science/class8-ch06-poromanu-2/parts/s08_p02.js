/* ৮খ: build one element with lentils on paper circles (মসুর = electron), sodium with "Na" in the centre: 2, then 8, then 1; the question
   for the comments; safety note (do not put lentils in the mouth). */
const _NA82 = (() => { const out = []; [[2, 0.028], [8, 0.05], [1, 0.072]].forEach(([n, r]) => { for (let j = 0; j < n; j++) { const a = -Math.PI / 2 + j * 2 * Math.PI / n; out.push([r * Math.cos(a), r * Math.sin(a)]); } }); return out; })();
part('s08_p02', { scene: 8, label: '৮খ', last: true, title: "নিজে করো: ডাল দিয়ে পরমাণু",
  screen: "পড়ার টেবিলে সাদা কাগজ, মাঝে ছোট বৃত্তে \"Na\", চারপাশে তিনটি বৃত্ত। ক্যামেরা উপর থেকে। মসুর ডাল একে একে পড়ে: প্রথম বৃত্তে ২টি, দ্বিতীয়টিতে ৮টি, তৃতীয়টিতে ১টি। লেবেল: মসুর ডাল = ইলেকট্রন; সোডিয়াম ২, ৮, ১। প্রশ্ন-কার্ড: কোন কোন মৌলের শেষ কক্ষপথে সোডিয়ামের মতো ১টি ইলেকট্রন? কমেন্টে লেখো। সাবধানতা: ডাল মুখে দেবে না।" }, [
  { c: "চাইলে কাগজে বৃত্ত এঁকে মসুর ডাল দিয়ে একটা পরমাণু বানাও। প্রতিটি ডাল একটি ইলেকট্রন।" },
  { c: "যেমন সোডিয়াম: প্রথম বৃত্তে দুটি, দ্বিতীয়টিতে আটটি, তৃতীয়টিতে একটি।" },
  { c: "এবার ছক দেখে বলো, কোন কোন মৌলের শেষ কক্ষপথে সোডিয়ামের মতো একটি ইলেকট্রন? উত্তরটা কমেন্টে লিখে জানাও।" }
], function (t, S) {
  const n = t < S.A(1) ? 0 : 2 * S.P(1, 0.0, 0.2) + 8 * S.P(1, 0.25, 0.75) + S.P(1, 0.8, 0.95) + (t >= S.A(2) ? 0 : 0);
  const grains = _NA82.map(([x, z], i) => ['ma', x, z, cl(n - i)]);
  const cam = W3.mix(CV81.dtSide(0.7, 0.45), CV81.dtTop(0.4, 0.12, 0, 40), ease(S.P(0, 0.1, 0.6)));
  W3.frame({ cam, v81: { dt: { paper: 'Na', grains } } });
  let u = '';
  if (t < S.A(1)) u += labK(1420, 300, 'মসুর ডাল = ইলেকট্রন', 'g', S.P(0, 0.6, 0.75), 46);
  if (t >= S.A(1)) u += labK(1420, 300, 'সোডিয়াম: ২, ৮, ১', 'g', S.P(1, 0.9, 1), 48);
  if (t >= S.A(2)) u += card(`<div style="font-size:48px">কোন কোন মৌলের শেষ কক্ষপথে<br>সোডিয়ামের মতো ১টি ইলেকট্রন?<br><span style="font-size:42px">উত্তর কমেন্টে লিখে জানাও</span></div>`, S.P(2, 0, 0.12), 1, 520, 880, 46).replace('left:0;width:1920px', 'left:960px;width:940px');
  u += labK(380, 880, '⚠ ডাল মুখে দেবে না', 'r', S.P(0, 0.3, 0.45), 44);
  return { gl: true, ui: u };
});
