/* ৪খ: the right idea, with the same objects. The image is behind the mirror, as far behind as the clock is in front: a top
   view beside the scene shows the clock 40 cm in front and its image 40 cm behind (the counts reach 40 before the narration
   says it); the clock moves 20 cm closer and its image comes 20 cm closer too, in the 3D mirror and in the diagram. */
function mrTop(q) {
  /* a top view in a navy panel: the mirror is the vertical line, the clock on its right, the image (dashed) on its left;
     1 cm = 8.5 px. q = {cz (m), panel, dist (0..1 count), img, step} */
  const X0 = 1060, Y0 = 190, W = 820, H = 580, mx = X0 + W / 2, my = Y0 + 350, k = 850, cz = q.cz, op = cl(q.panel);
  if (op <= 0) return { svg: '', ui: '' };
  let s = `<g opacity="${op.toFixed(2)}"><rect x="${X0}" y="${Y0}" width="${W}" height="${H}" rx="36" fill="rgba(15,27,61,.94)" stroke="#33488c" stroke-width="4"/>`;
  s += `<line x1="${mx}" y1="${Y0 + 120}" x2="${mx}" y2="${Y0 + H - 50}" stroke="${COL9B.mirror}" stroke-width="10" stroke-linecap="round"/>`;
  for (let y = Y0 + 130; y <= Y0 + H - 60; y += 30) s += `<line x1="${mx - 8}" y1="${y}" x2="${mx - 34}" y2="${y + 22}" stroke="#9fb2bd" stroke-width="6" stroke-linecap="round"/>`;
  const cx = mx + cz * k, ix = mx - cz * k, R = MR.CLOCK.r * k;
  s += `<rect x="${F(cx - 0.0225 * k)}" y="${F(my - R)}" width="${F(0.045 * k)}" height="${F(2 * R)}" rx="8" fill="#1f6f8b" stroke="#fff" stroke-width="4"/>`;
  if (q.img > 0) s += `<rect x="${F(ix - 0.0225 * k)}" y="${F(my - R)}" width="${F(0.045 * k)}" height="${F(2 * R)}" rx="8" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="12 9" opacity="${cl(q.img).toFixed(2)}"/>`;
  s += '</g>';
  let u = `<div class="abs" style="left:${X0}px;width:${W}px;top:${Y0 + 22}px;text-align:center;color:#fff;font-weight:700;font-size:48px;opacity:${op.toFixed(2)}">ওপর থেকে দেখা (সেমি)</div>`;
  u += t9b(mx, Y0 + H - 22, 'আয়না', COL9B.mirror, op, 46);
  u += t9b(cx + 10, my + R + 50, 'ঘড়ি', '#fff', op, 48);
  u += t9b(ix - 10, my + R + 50, 'প্রতিবিম্ব', '#fff', op * cl(q.img), 48);
  if (q.dist > 0) {
    const n = Math.round(cz * 100 * cl(q.dist)), y = my - R - 40;
    s += `<line x1="${mx}" y1="${y}" x2="${F(mx + (cx - mx) * cl(q.dist))}" y2="${y}" stroke="${'#6BD66B'}" stroke-width="8"/><line x1="${mx}" y1="${y}" x2="${F(mx - (mx - ix) * cl(q.dist))}" y2="${y}" stroke="#6BD66B" stroke-width="8"/>`;
    u += t9b((mx + cx) / 2, y - 46, BN(n), '#6BD66B', op, 64) + t9b((mx + ix) / 2, y - 46, BN(n), '#6BD66B', op, 64);
  }
  return { svg: s, ui: u };
}
part('s04_p02', { scene: 4, label: '৪খ', title: "প্রতিবিম্ব আয়নার পেছনে, সমান দূরে",
  screen: "একই ঘর, ঘড়ি ৪০ সেমি দূরে। ডানে নেভি প্যানেলে ওপর থেকে দেখা নকশা: খাড়া রেখা আয়না, ডানে ঘড়ি, বাঁয়ে বিন্দুরেখায় প্রতিবিম্ব; সবুজ দূরত্ব দুই দিকে ০ থেকে ৪০ সেমি গোনে। শব্দ-কার্ড: প্রতিবিম্ব। তারপর ঘড়ি ২০ সেমি এগোয়: আয়নার ভেতরের ঘড়ি আর নকশার প্রতিবিম্বও ২০ সেমি এগোয়, দুটো দূরত্বই ২০ সেমি। সবুজ টিক।" }, [
  { c: "আসলে প্রতিবিম্ব তৈরি হয় আয়নার পেছনে। একে বলে প্রতিবিম্ব।" },
  { c: "ঘড়িটা আয়না থেকে যত দূরে, প্রতিবিম্বও আয়নার পেছনে ঠিক তত দূরে। এখানে দুটোই ৪০ সেন্টিমিটার।", d: 8.4 },
  { c: "ঘড়িটা ২০ সেন্টিমিটার এগিয়ে দাও। প্রতিবিম্বও ২০ সেন্টিমিটার এগিয়ে এল!", d: 7.2 }
], function (t, S) {
  const cz = 0.4 - 0.2 * ease(S.P(2, 0.1, 0.45));
  const P = W3.frame({ cam: C9E.left(), t, sunK: 0, dim: 0.3, mr: { clockZ: cz } });
  let s = '', u = '';
  const d = mrTop({ cz, panel: S.P(0, 0, 0.2), img: S.P(0, 0.2, 0.45), dist: t < S.A(2) ? ease(S.P(1, 0.05, 0.5)) : 1 });
  s += d.svg; u += d.ui;
  u += termCard('প্রতিবিম্ব', 'Image', S.P(0, 0.55, 0.68), 1 - S.P(1, 0, 0.1), 520, 380, 0.85);
  s += tick(1500, 830, 46, S.P(2, 0.75, 0.9));
  return { gl: true, svg: s, ui: u };
});
