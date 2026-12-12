/* ৮ক: নিজে করো, the book's activity: draw the brain from a chart and write each part's job. The khata on the study table from above;
   the drawing draws itself (no hand): outline, three parts in colour, names. Materials and steps in a panel at the left. */
const KHC852 = (k = 0) => { const R = Q8.DT, x = R.X - 0.06 + 0.03 * k; return { pos: [x, R.TY + 0.42 - 0.1 * k, R.TZ + 0.065], look: [x, R.TY, R.TZ + 0.06], fov: 44, up: [0, 0, -1], near: 0.02 }; };
part('s08_p01', { scene: 8, label: '৮ক', first: true, title: "নিজে করো: মস্তিষ্ক আঁকো",
  screen: "ব্যানার 'নিজে করো'। পড়ার টেবিলে খাতা, উপর থেকে; পাশে পেনসিল আর রঙপেনসিল। বাঁয়ে প্যানেলে উপকরণ: খাতা, পেনসিল, রঙপেনসিল; তারপর ধাপ ১ বাইরের রেখা আঁকো, ২ তিন অংশ তিন রঙে, ৩ নাম লেখো (পনস, মেডুলাও)। খাতার পাতায় রেখা নিজে নিজে আঁকা হয়, রং ভরে, নাম আসে।" }, [
  { c: "নিজে করো। লাগবে একটা খাতা, পেনসিল আর কয়েকটা রঙপেনসিল।" },
  { c: "এক: মস্তিষ্কের বাইরের রেখা আঁকো। দুই: তিন অংশ তিন রঙে রং করো।" },
  { c: "তিন: প্রতিটি অংশের নাম লেখো, পনস আর মেডুলাও।" }
], function (t, S) {
  let s = '', u = '';
  const k = t < S.A(1) ? 0 : t < S.A(2) ? 0.62 * S.P(1, 0.05, 0.95) : 0.62 + 0.22 * S.P(2, 0.1, 0.8);
  W3.frame({ cam: KHC852(ease(S.P(0, 0.1, 0.6))), sun: [-6, 20, 14], v81: { dt: { paper: 'none', grains: [] } }, v852: { khata: { k } } });
  u += banner2('নিজে করো', S.P(0, 0, 0.2), 1, 135, '✎');
  u += panel(60, 250, 640, 600, 1);
  u += `<div class="abs" style="left:100px;top:285px;width:570px;color:#fff;font-weight:600;font-size:44px;line-height:1.55">` +
    `<div style="opacity:${S.P(0, 0.2, 0.35).toFixed(2)}"><b style="color:${Y}">উপকরণ:</b> খাতা, পেনসিল, রঙপেনসিল</div>` +
    `<div style="opacity:${(t >= S.A(1) ? S.P(1, 0, 0.15) : 0).toFixed(2)};margin-top:14px"><b style="color:${Y}">১</b> বাইরের রেখা আঁকো</div>` +
    `<div style="opacity:${(t >= S.A(1) ? S.P(1, 0.45, 0.6) : 0).toFixed(2)}"><b style="color:${Y}">২</b> তিন অংশ তিন রঙে</div>` +
    `<div style="opacity:${(t >= S.A(2) ? S.P(2, 0, 0.15) : 0).toFixed(2)}"><b style="color:${Y}">৩</b> নাম লেখো, পনস আর মেডুলাও</div></div>`;
  return { gl: true, svg: s, ui: u };
});
