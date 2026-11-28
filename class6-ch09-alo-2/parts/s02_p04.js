/* ২ঘ: fig 9.4খ in motion. The same five parallel rays on a crumpled sheet of paper: each meets the paper where its surface
   slopes a different way (its own normal from the height field), so the reflected rays go off in different directions. */
part('s02_p04', { scene: 2, label: '২ঘ', last: true, title: "চিত্র ৯.৪খ: বিক্ষিপ্ত প্রতিফলন",
  screen: "একই টেবিলে থালার জায়গায় কোঁচকানো সাদা কাগজ। একই পাঁচটি সমান্তরাল রশ্মি পড়ে, কিন্তু ফেরা রশ্মিগুলো নানা দিকে ছড়িয়ে যায়। শব্দ-কার্ড: বিক্ষিপ্ত প্রতিফলন (অনিয়মিত, ব্যাপ্ত)। শেষে হুকের প্রশ্নের প্রথম উত্তর।" }, [
  { c: "এবার চিত্র ৯.৪খ। একই আলো ফেলি একটা কোঁচকানো কাগজে।" },
  { c: "আসা রশ্মি সমান্তরাল। কিন্তু ফেরা রশ্মিগুলো ছড়িয়ে যায় নানা দিকে।" },
  { c: "এর নাম বিক্ষিপ্ত প্রতিফলন। বইয়ে একে অনিয়মিত বা ব্যাপ্ত প্রতিফলনও বলা হয়েছে।" },
  { c: "হুকের সাদা কাগজও তাই করে। আলো চারদিকে ছড়িয়ে দেয়, তাই দেয়ালের এক জায়গায় অল্প আলো পৌঁছায়।" }
], function (t, S) {
  const th = 50, a = th * Math.PI / 180, d = [-Math.sin(a), -Math.cos(a), 0];
  const R0 = tbRays(th, 'paper');
  const P = W3.frame({ cam: C9C.side(), t, dim: 0.6, sunK: 0, bg: '#0b0e16', tb: { thing: 'paper', th, rays: ease(S.P(0, 0.5, 0.95)), out: ease(S.P(1, 0.35, 0.75)) }, hands: [torchHand(R0[2].L, d, SHOULDER4())] });
  let s = '', u = '';
  u += `<div class="abs" style="left:50px;top:150px;opacity:${S.P(0, 0, 0.2).toFixed(2)}"><span class="fig">চিত্র ৯.৪খ</span></div>`;
  { const [x, y] = P(TB.X + 0.06, TB.TOP, TB.PAPER.z + 0.12); u += lab(x - 360, y - 10, 'কোঁচকানো কাগজ', 'name', S.P(0, 0.2, 0.35)); }
  { const [x, y] = P(TB.X - 0.12, TB.TOP + 0.28, TB.PAPER.z); u += lab(x, y, 'নানা দিকে', 'move', S.P(1, 0.75, 0.88) * (1 - S.P(3, 0, 0.1))); }
  u += termCard('বিক্ষিপ্ত প্রতিফলন', 'Diffuse reflection', S.P(2, 0.3, 0.42), 1 - S.P(3, 0, 0.1), 1450, 640, 0.8);
  return { gl: true, svg: s, ui: u };
});
