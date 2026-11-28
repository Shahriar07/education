/* ৩খ: fig 9.5 in motion, part 2. Thrown at 35° from the normal the ball comes back on the other side at 35°; then at 55°.
   The normal at the wall (white, dashed) and both angles (sky blue in, pink out) are drawn in the ground plane through I,
   where the throw's direction is measured. The earlier path is dimmed, not removed. */
function wlAngles(P, th, o) {
  if (o <= 0) return '';
  const I = [WL.X + WL.I[0], 0.012, WL.I[2]], a = th * Math.PI / 180, R = 0.55, arc = (sg) => { const p = []; for (let k = 0; k <= 20; k++) { const b = sg * a * k / 20; p.push([I[0] + R * Math.sin(b), I[1], I[2] + R * Math.cos(b)]); } return p; };
  return path3(P, [I, [I[0], I[1], I[2] + 1.3]], '#ffffff', 6, '18 12', o) + path3(P, arc(-1), COL9B.inc, 9, '', o) + path3(P, arc(1), COL9B.ref, 9, '', o);
}
part('s03_p02', { scene: 3, label: '৩খ', title: "চিত্র ৯.৫: বল কোণ করে ছুঁড়লে",
  screen: "একই দেয়াল। বল ৩৫° কোণে ছোঁড়া হয়: অন্য পাশে একই কোণে ফেরে; দেয়ালের লম্ব রেখা (সাদা ড্যাশ) আর দুই পাশের কোণ (আকাশি ও গোলাপি) সমান দেখায়। আগের পথ আবছা হয়ে থাকে; তারপর ৫৫° কোণে আরেকবার। নোট: ১৪ গুণ ধীরে।" }, [
  { c: "এবার কোণ করে ছুঁড়ে দাও। বল ফেরে অন্য পাশে, কোণ করে।", d: 6.4 },
  { c: "আরও বাঁকা করে ছুঁড়লেও, বল ঠিক যে কোণে ছোঁড়া হয়, সে কোণেই ফিরে যায়।", d: 7.0 },
  { c: "দর্পণে আলোর বেলায়ও ঠিক এই ঘটনাই ঘটে।" }
], function (t, S) {
  const P0 = W3.frame({ cam: C9D.wall(), t, wl: {} });
  const A = wlThrow(P0, t, S.A(0) + 0.6, 35, t < S.A(1) ? 1 : 0.35), B = wlThrow(P0, t, S.A(1) + 0.4, 55);
  const cur = t >= S.A(1) + 0.4 ? B : A;
  const P = W3.frame({ cam: C9D.wall(), t, wl: { ball: cur.ball, spin: cur.spin } });
  let s = A.svg + (t >= S.A(1) + 0.4 ? B.svg : ''), u = '';
  s += wlAngles(P, t < S.A(1) + 0.4 ? 35 : 55, t < S.A(1) + 0.4 ? S.P(0, 0.75, 0.9) : S.P(1, 0.8, 0.92));
  u += `<div class="abs" style="left:50px;top:150px"><span class="fig">চিত্র ৯.৫</span></div>`;
  u += note9('১৪ গুণ ধীরে', 1);
  const lt = t < S.A(1) + 0.4 ? S.P(0, 0.8, 0.92) : S.P(1, 0.85, 0.95);
  { const [x, y] = P(WL.X - 0.5, 0, 0.75); u += lab(x - 60, y + 50, 'ছোঁড়ার কোণ', 'name', lt); }
  { const [x, y] = P(WL.X + 0.5, 0, 0.75); u += lab(x + 60, y + 50, 'ফেরার কোণ', 'name', lt); }
  return { gl: true, svg: s, ui: u };
});
