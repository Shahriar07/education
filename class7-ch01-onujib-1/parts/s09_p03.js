/* ৯গ: the teaser: a piece of wet bread with a white-black cottony layer; next video card */
part('s09_p03', { scene: 9, label: '৯গ', last: true, title: "পরের ভিডিও",
  screen: "3D টেবিলে এক টুকরা ভেজা পাউরুটি, ওপরে সাদা-কালো তুলোর মতো আস্তরণ; ক্যামেরা পাশ থেকে রুটিতে জুম ইন। প্রশ্ন-কার্ড \"এটা কে?\"। শেষে \"পরের ভিডিও\" কার্ড: ছত্রাক, শৈবাল, অ্যামিবা ও এন্টামিবা।" }, [
  { c: "শেষে একটা ধাঁধা। ভেজা পাউরুটি কয়েক দিন অন্ধকারে রাখলে ওপরে সাদা-কালো তুলোর মতো আস্তরণ জন্মায়।" },
  { c: "এটা কে? জানবে পরের ভিডিওতে।" }
], function (t, S) {
  const cam = W3.mix(CV71.dWide(), CV71.dAt(0.48, 0.18, 0.3, 0.16), ease(S.P(0, 0.1, 0.8)));
  W3.frame({ cam, v71: { disp: { show: ['bread'] } } });
  let u = card('এটা কে?', S.P(1, 0, 0.12), 1 - S.P(1, 0.4, 0.5), 150, 700, 66);
  if (t >= S.A(1)) u += `<div class="abs" style="left:360px;top:300px;width:1200px;box-sizing:border-box;text-align:center;opacity:${S.P(1, 0.45, 0.6).toFixed(2)};transform:scale(${back(S.P(1, 0.45, 0.75)).toFixed(3)});background:#DDF4F1;border:6px solid #3FB8A8;border-radius:40px;padding:34px 40px 24px;color:#145C54"><div style="font-weight:700;font-size:60px">পরের ভিডিও</div><div style="font-weight:700;font-size:56px;line-height:1.4;color:#0f1b3d">ছত্রাক, শৈবাল, অ্যামিবা ও এন্টামিবা</div></div>`;
  return { gl: true, ui: u };
});
