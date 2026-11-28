/* ২গ: fig 9.4ক in motion. Your hand holds a torch above a new steel থালা in the corner of a room, 50° from the vertical;
   five parallel rays 1.1 cm apart reach its flat, polished bottom (n = up everywhere) and come back parallel. */
const SHOULDER4 = () => [TB.X + 0.78, TB.TOP + 0.78, -0.05];   // you stand to the right of the table: the forearm comes in from the upper right, as in the book
part('s02_p03', { scene: 2, label: '২গ', title: "চিত্র ৯.৪ক: নিয়মিত প্রতিফলন",
  screen: "3D ঘরের কোণে টেবিল, তার ওপর নতুন চকচকে স্টিলের থালা। তোমার হাতের টর্চ থেকে পাঁচটি সমান্তরাল রশ্মি থালায় পড়ে, আর সমান্তরাল হয়েই ফিরে যায় (বইয়ের চিত্রের মতো পাশ থেকে)। শব্দ-কার্ড: নিয়মিত প্রতিফলন।" }, [
  { c: "এবার বইয়ের চিত্র ৯.৪ক। নতুন, মসৃণ স্টিলের থালায় টর্চের আলো ফেলি।" },
  { c: "আসা রশ্মিগুলো পরস্পর সমান্তরাল। দেখো, ফেরা রশ্মিগুলোও সমান্তরাল!" },
  { c: "আলো যে কোণে পড়ে, ঠিক সে কোণেই ফিরে যায়। একে বলে নিয়মিত প্রতিফলন।" }
], function (t, S) {
  const th = 50, a = th * Math.PI / 180, d = [-Math.sin(a), -Math.cos(a), 0];
  const R0 = tbRays(th, 'plate');
  const P = W3.frame({ cam: C9C.side(), t, dim: 0.6, sunK: 0, bg: '#0b0e16', tb: { thing: 'plate', th, rays: ease(S.P(0, 0.55, 0.95)), out: ease(S.P(1, 0.35, 0.75)) }, hands: [torchHand(R0[2].L, d, SHOULDER4())] });
  let s = '', u = '';
  u += `<div class="abs" style="left:50px;top:150px;opacity:${S.P(0, 0, 0.2).toFixed(2)}"><span class="fig">চিত্র ৯.৪ক</span></div>`;
  { const [x, y] = P(TB.X + 0.09, TB.TOP, TB.PLATE.z + 0.16); u += lab(x - 420, y - 10, 'নতুন স্টিলের থালা', 'name', S.P(0, 0.2, 0.35)); }
  { const q = R0[0], [x, y] = P(...q.L.map((v, i) => v + (q.M[i] - v) * 0.3)); u += lab(x + 150, y - 30, 'সমান্তরাল', 'move', S.P(1, 0.1, 0.25)); }
  { const q = R0[0], [x, y] = P(...q.M.map((v, i) => v + (q.R[i] - v) * 0.7)); u += lab(x - 170, y, 'সমান্তরাল', 'move', S.P(1, 0.7, 0.85)); }
  u += termCard('নিয়মিত প্রতিফলন', 'Regular reflection', S.P(2, 0.6, 0.72), 1, 1450, 640, 0.8);
  return { gl: true, svg: s, ui: u };
});
