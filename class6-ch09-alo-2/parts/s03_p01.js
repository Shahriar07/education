/* ৩ক: fig 9.5 in motion, part 1. A question first; then a taped tennis ball thrown straight at the wall (along the normal)
   comes straight back. The path is computed (wlPath: 15 m/s, g = 9.15 m/s², an ideal bounce) and shown 14 times slower. */
/* the ball and its trail for a throw at th degrees, started at time t0 of the part (slowed by WL.SLOW) */
function wlThrow(P, t, t0, th, trailO = 1) {
  const W = wlPath(th), s = cl((t - t0) / WL.SLOW, 0, W.total), pts = [];
  for (let k = 0; k <= 40; k++) { const q = s * k / 40; pts.push(W.at(q)); }
  const b = t >= t0 ? W.at(s) : null; let ring = '';
  if (b && trailO >= 1 && s < W.total) { const [x, y] = P(...b); ring = `<circle cx="${F(x)}" cy="${F(y)}" r="34" fill="none" stroke="#fff" stroke-width="7" opacity=".9"/>`; }
  const gnd = pts.map(q => [q[0], 0.01, q[2]]);   /* the path's shadow on the ground: the throw's direction seen from above */
  return { ball: b, spin: s * 40, svg: (s > 0 && trailO > 0 ? path3(P, gnd, '#0f1b3d', 6, '3 12', 0.55 * trailO) + path3(P, pts, '#ffffff', 7, '4 14', trailO) : '') + ring };
}
part('s03_p01', { scene: 3, label: '৩ক', first: true, title: "চিত্র ৯.৫: বল সোজা ছুঁড়লে",
  screen: "প্রশ্ন, ভাবার বিরতি। 3D গলির দেয়াল, ওপর থেকে তিন-চতুর্থাংশ দৃশ্য (বইয়ের চিত্র ৯.৫-এর মতো)। টেপ মোড়ানো টেনিস বল ফ্রেমের বাইরে থেকে এসে সোজা দেয়ালে লাগে, সোজাই ফিরে আসে; পেছনে সাদা বিন্দুর পথ থেকে যায়। কোণায় নোট: ১৪ গুণ ধীরে।" }, [
  { c: "দেয়ালে বল ছুঁড়ে মারলে বল কোন দিকে ফিরে আসে? একটু ভাবো।", d: 5.4 },
  { c: "বইয়ের চিত্র ৯.৫ দেখো। টেপ মোড়ানো টেনিস বলটা সোজা দেয়ালে ছুঁড়লে, সোজাই ফিরে আসে।", d: 7.2 }
], function (t, S) {
  const P0 = W3.frame({ cam: C9D.wall(), t, wl: {} });   // the projector of this camera (the world is built on the first frame)
  const th0 = wlThrow(P0, t, S.A(1) + 1.0, 0);
  const P = W3.frame({ cam: C9D.wall(), t, wl: { ball: th0.ball, spin: th0.spin } });
  let s = th0.svg, u = '';
  u += `<div class="abs" style="left:50px;top:150px;opacity:${S.P(0, 0, 0.15).toFixed(2)}"><span class="fig">চিত্র ৯.৫</span></div>`;
  u += note9('১৪ গুণ ধীরে', S.P(1, 0.1, 0.2));
  { const [x, y] = P(WL.X + 1.4, 2.0, -0.1); u += lab(x, y, 'দেয়াল', 'name', S.P(0, 0.1, 0.25)); }
  return { gl: true, svg: s, ui: u };
});
