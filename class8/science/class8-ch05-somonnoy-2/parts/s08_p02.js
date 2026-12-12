/* ৮খ: step four: each part's job beside it; the camera comes closer to the page. Then the question to the comments. */
part('s08_p02', { scene: 8, label: '৮খ', last: true, title: "নিজে করো: কাজ লেখো",
  screen: "খাতার পাতায় জুম; প্রতিটি অংশের পাশে তার কাজ বেগুনি কালিতে লেখা হয় (চিন্তা, স্মৃতি, দেখা; দেখা ও শোনা; ভারসাম্য; হৃৎস্পন্দন, শ্বাস)। বাঁয়ে প্যানেলে ধাপ ৪। শেষে হলুদ লেবেল: তোমার তালিকা কমেন্টে লিখে জানাও।" }, [
  { c: "চার: প্রতিটি অংশের পাশে তার কাজ লেখো।" },
  { c: "কোন অংশ কী কাজ করে, তোমার তালিকাটা কমেন্টে লিখে জানাও।" }
], function (t, S) {
  let s = '', u = '';
  const k = 0.85 + 0.15 * S.P(0, 0.15, 0.9);
  W3.frame({ cam: KHC852(1 + 0.6 * ease(S.P(0, 0, 0.5))), sun: [-6, 20, 14], v81: { dt: { paper: 'none', grains: [] } }, v852: { khata: { k, words: true } } });
  u += panel(60, 250, 640, 260, 1) + `<div class="abs" style="left:100px;top:300px;width:570px;color:#fff;font-weight:600;font-size:44px;line-height:1.5"><b style="color:${Y}">৪</b> প্রতিটি অংশের পাশে তার কাজ লেখো</div>`;
  if (t >= S.A(1)) u += labK(380, 640, 'তালিকা কমেন্টে জানাও', 'y', S.P(1, 0.1, 0.25), 46);
  return { gl: true, svg: s, ui: u };
});
