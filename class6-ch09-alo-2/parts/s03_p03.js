/* ৩গ: village. In the sunny yard you hold a small hand mirror; the sunlight reflected by it makes a bright spot on the bamboo
   wall of the house; turning the mirror a little moves the spot. vyRay: r = d - 2 (d.n) n, the spot where r meets the wall
   (z = -6). Spot radius ≈ mirror radius 6 cm + 4 m × 0.0087 (the Sun's half-degree) ≈ 9 cm. */
part('s03_p03', { scene: 3, label: '৩গ', title: "গ্রাম: রোদে হাতের আয়না",
  screen: "3D গ্রামের উঠোন, রোদ, টিনের চালের ঘর, বাঁশের বেড়ার দেয়াল। তোমার হাতে লাল ফ্রেমের ছোট হাত-আয়না; রোদের রশ্মি আয়নায় পড়ে প্রতিফলিত হয়ে বেড়ায় উজ্জ্বল দাগ ফেলে। আয়না একটু ঘোরে, দাগ বেড়ার ওপর সরে।" }, [
  { c: "গ্রামের উঠোনে কড়া রোদ। হাতের ছোট আয়নাটা রোদে ধরো।" },
  { c: "ঘরের বেড়ায় একটা উজ্জ্বল আলোর দাগ পড়ল!" },
  { c: "আয়নাটা একটু ঘোরালেই দাগটা সরে যায়। কারণ, আলো যে কোণে পড়ে, সে কোণেই ফেরে।", d: 7.6 }
], function (t, S) {
  const tilt = t < S.A(2) ? 0 : 6 * Math.sin(ease(S.P(2, 0.05, 0.95)) * Math.PI * 2), on = ease(S.P(1, 0, 0.2));
  const R = vyRay(tilt), M = VY.M, Yv = (() => { const n = R.n, y = [-n[0] * n[1], 1 - n[1] * n[1], -n[2] * n[1]], l = Math.hypot(...y); return y.map(v => v / l); })();
  const handle = M.map((v, i) => v - Yv[i] * 0.12), shoulder = [M[0] + 0.22, M[1] - 0.3, M[2] + 0.5];
  const rays9b = on > 0 ? [{ a: M.map((v, i) => v - R.d[i] * 3), b: M, r: 0.004 }, { a: M, b: M.map((v, i) => v + (R.W[i] - v) * on), r: 0.004 }] : [{ a: M.map((v, i) => v - R.d[i] * 3), b: M.map((v, i) => v - R.d[i] * 3 * (1 - ease(S.P(0, 0.5, 0.95)))), r: 0.004 }];
  const P = W3.frame({ cam: C9D.yard(), t, vy: { tilt, on: on >= 1 ? 1 : 0 }, rays9b, hands: [{ n: 'gripX', at: handle, rod: Yv, toward: shoulder }] });
  let s = '', u = '';
  { const [x, y] = P(...M); u += lab(x + 150, y + 80, 'হাতের আয়না', 'name', S.P(0, 0.5, 0.65)); }
  if (on >= 1) { const [x, y] = P(...R.W); u += lab(x, y - 110, 'আলোর দাগ', 'move', S.P(1, 0.3, 0.45)); }
  { const [x, y] = P(M[0] - 0.9, M[1] + 1.2, M[2] + 0.2); u += lab(x, y, 'রোদ', 'move', S.P(0, 0.4, 0.55) * (1 - S.P(1, 0.6, 0.8))); }
  return { gl: true, svg: s, ui: u };
});
