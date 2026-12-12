/* ৫খ: days 1 to 5, day and night; the question; the stem bends to the window (light), the roots away */
part('s05_p02', { scene: 5, label: '৫খ', title: "চার-পাঁচ দিন পর",
  screen: "একই বোতল, পাশ থেকে। দিনের গণনা ১ থেকে ৫, দিনে জানালা দিয়ে রোদ, রাতে অন্ধকার। প্রশ্ন-কার্ড: কাণ্ড কোন দিকে যাবে? আর মূল? তারপর কাণ্ডের আগা জানালার দিকে বাঁকে, মূল উল্টো দিকে; ক্যামেরা উপরে উঠে কাত হয়ে বাঁকের দিক দেখায়।" }, [
  { c: "দিনে আলো আসে জানালা দিয়ে, রাতে অন্ধকার। এভাবে চার-পাঁচ দিন যায়।" },
  { c: "কাণ্ড কোন দিকে বাঁকবে? আর মূল?", d: 6 },
  { c: "দেখো, কাণ্ড বেঁকেছে জানালার বাইরের দিকে, আলোর দিকে। আর মূল বেঁকেছে উল্টো দিকে।" }
], function (t, S) {
  const X = Q85B.LAB, bx = -2.2 + 0.42, by = 0.875, bz = -0.3;
  const days = 5 * cl(S.P(0, 0.05, 0.95)), night = t < S.A(1) && days < 4.95 ? Math.pow(Math.max(0, -Math.cos(days * 2 * Math.PI)), 0.6) : 0;
  const bend = t < S.A(1) ? 0.25 * days / 5 : t < S.A(2) ? 0.25 : 0.25 + 0.75 * ease(S.P(2, 0.05, 0.6));
  const side = CV85B.lab([bx + 0.05, by + 0.2, bz + 0.62], [bx - 0.01, by + 0.17, bz], 34), up = CV85B.lab([bx + 0.12, by + 0.62, bz + 0.5], [bx - 0.02, by + 0.18, bz], 36);
  const cam = t < S.A(2) ? side : W3.mix(side, up, ease(S.P(2, 0.55, 0.95)));
  const P = W3.frame({ cam, sun: [-26, 13, 3], v85: { night }, v85b: { lab: { ml: 1650, cork: true, seed: true, bend, days: days / 5 }, sunK: 1 - night, skyK: 1 - 0.75 * night } });
  let s = '', u = '';
  u += `<div class="abs" style="right:60px;top:40px"><span class="fig">চিত্র ৫.১</span></div>`;
  if (t < S.A(1)) u += labK(1720, 160, 'দিন ' + BN(Math.min(5, 1 + Math.floor(days))), night > 0.5 ? 'b' : 'y', 1, 50);
  if (t >= S.A(1) && t < S.A(2)) u += qcard2('কাণ্ড কোন দিকে বাঁকবে? আর মূল?', S.P(1, 0.05, 0.2), 1, 130, 1100, 58);
  if (t >= S.A(2)) { const B = (x, y, z) => P(X + bx + x, by + y, bz + z), [sx, sy] = B(-0.06, 0.34, 0), [rx, ry] = B(0.06, 0.1, 0);
    s += arrow2(sx + 20, sy - 30, sx - 200, sy - 30, S.P(2, 0.3, 0.45), '#7CE38B'); u += labK(sx - 120, sy - 110, 'কাণ্ড: আলোর দিকে', 'g', S.P(2, 0.3, 0.45), 44);
    s += arrow2(rx - 20, ry, rx + 200, ry, S.P(2, 0.55, 0.7), '#FF6B5E'); u += labK(rx + 170, ry + 80, 'মূল: উল্টো দিকে', 'r', S.P(2, 0.55, 0.7), 44); }
  return { gl: true, svg: s, ui: u };
});
