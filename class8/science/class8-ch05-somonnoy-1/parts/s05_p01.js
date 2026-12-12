/* ৫ক: চিত্র ৫.১: the materials one by one by the lab's grill window: the wide-mouthed bottle, the nutrient solution poured (pour3.js),
   the cork with a hole, the seedling, the bottle by the window */
part('s05_p01', { scene: 5, label: '৫ক', first: true, title: "পরীক্ষা: বোতলে চারা",
  screen: "স্কুলের ল্যাব, বাঁ দেয়ালে গ্রিল দেওয়া জানালা, তার নিচে সাদা বেঞ্চ। ছোট নীরব ট্যাগ \"চিত্র ৫.১\"। একে একে: বড় মুখের স্বচ্ছ কাচের বোতল (লেবেল); বিকার নিজেই কাত হয়ে ফিকে হলুদ-সবুজ পুষ্টি দ্রবণ ঢালে, ধারা কিনারা থেকে বাঁকা পথে বোতলে পড়ে, বোতলে দ্রবণের তল উঠে আসে; ছিদ্রওয়ালা কর্ক নেমে বোতলের মুখে বসে, তাতে চারা: উপরে কাণ্ডের আগা আর তিনটি পাতা, নিচে সাদা মূল দ্রবণে ডোবা। ক্যামেরা প্রতিটিতে জুম করে, শেষে পিছিয়ে জানালাসহ পুরোটা দেখায়।" }, [
  { c: "এসো, একটা পরীক্ষা করি। লাগবে বড় মুখের একটা স্বচ্ছ কাচের বোতল।" },
  { c: "বোতলে পুষ্টি দ্রবণ ঢালো।" },
  { c: "ছিদ্রওয়ালা একটা কর্কে একটা সবল চারা বসাও। চারার মূল থাকবে দ্রবণে ডুবে।" },
  { c: "এবার বোতলটা রাখো জানালার কাছে, যেখানে আলো আসে।" }
], function (t, S) {
  const X = Q85B.LAB, bx = -2.2 + 0.42, by = 0.875, bz = -0.3;
  const pour = t >= S.A(1) ? S.P(1, 0.05, 0.95) : 0, pourP = t >= S.A(1) ? S.P(1, 0.05, 0.95) - 1 / 30 / Math.max(1, S.A(2) - S.A(1)) / 0.9 : 0;
  const lab = { ml: t < S.A(1) ? 0 : 1650, cork: t >= S.A(2), corkIn: t >= S.A(2) ? ease(S.P(2, 0.05, 0.4)) : 0, seed: t >= S.A(2) };
  if (t >= S.A(1) && t < S.A(2)) { lab.pour = pour; lab.pourP = Math.max(0, pourP); }
  const close = CV85B.lab([bx + 0.55, by + 0.22, bz + 0.55], [bx + 0.05, by + 0.12, bz], 36), wide = CV85B.lab([0.6, 1.55, 1.4], [bx + 0.1, 1.15, bz], 46);
  const cam = t < S.A(3) ? W3.mix(wide, close, ease(S.P(0, 0.3, 0.8))) : W3.mix(close, wide, ease(S.P(3, 0.05, 0.6)));
  const P = W3.frame({ cam, sun: [-26, 13, 3], v85b: { lab } });
  let s = '', u = '';
  u += `<div class="abs" style="right:60px;top:40px"><span class="fig">চিত্র ৫.১</span></div>`;
  const B = (x, y, z) => P(X + bx + x, by + y, bz + z);
  if (t < S.A(1)) { const [lx, ly] = B(-0.02, 0.24, 0); u += labK(lx, ly - 40, 'বড় মুখের বোতল', 'b', S.P(0, 0.5, 0.65), 44); }
  if (t >= S.A(1) && t < S.A(2)) { const [lx, ly] = B(0.1, 0.32, 0); u += labK(lx + 60, ly - 60, 'পুষ্টি দ্রবণ', 'g', S.P(1, 0.1, 0.25), 44); }
  if (t >= S.A(2) && t < S.A(3)) { const [cx, cy] = B(0.05, 0.225, 0), [rx, ry] = B(0.03, 0.12, 0.06), [sx, sy] = B(0, 0.33, 0);
    u += labK(cx + 210, cy, 'ছিদ্রওয়ালা কর্ক', 'o', S.P(2, 0.35, 0.5), 42); u += labK(sx + 160, sy - 40, 'চারা', 'g', S.P(2, 0.45, 0.6), 42); u += labK(rx + 200, ry + 20, 'মূল', 'w', S.P(2, 0.7, 0.85), 42); }
  if (t >= S.A(3)) { const [wx, wy] = P(X - 2.2, 2.25, -0.3); u += labK(cl(wx + 60, 200, 1700), cl(wy, 220, 800), 'জানালা', 'y', S.P(3, 0.4, 0.55), 44); }
  return { gl: true, svg: s, ui: u };
});
