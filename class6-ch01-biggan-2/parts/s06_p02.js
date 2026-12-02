/* ৬খ: the eye tilted 45°: the camera goes to that eye; through the 5 mm thick clear ruler the line's end sits under 7.5 cm */
part('s06_p02', { scene: 6, label: '৬খ', title: "চিত্র ১.১: হেলানো চোখ",
  screen: "একই রুলার, পাশ থেকে; চোখ ডানে ৪৫° হেলানো; দৃষ্টিরেখা রেখার শেষ বিন্দু পর্যন্ত। তারপর ক্যামেরা সেই হেলানো চোখের জায়গায় যায়: স্বচ্ছ রুলারের ভেতর দিয়ে রেখার শেষ মাথা ৭.৫ সেমির দাগের নিচে দেখা যায়, লাল বৃত্ত, লেবেল '৭.৫ সেমি?', লাল ক্রস। শেষে পাশ থেকে দুটো পাশাপাশি: খাড়া চোখ ৭.০ (টিক), হেলানো ৭.৫ (ক্রস)।" }, [
  { c: "কিন্তু চোখ পাশ থেকে হেলিয়ে দেখলে কী হয়?", d: 4.5 },
  { c: "রুলারটা পাঁচ মিলিমিটার পুরু। হেলানো চোখ থেকে দেখলে রেখার শেষ মাথা পড়ে সাড়ে সাত সেন্টিমিটারের দাগের নিচে। এটা ভুল।" },
  { c: "তাই মাপার সময় চোখ রাখতে হয় ঠিক দাগের ওপরে।" }
], function (t, S) {
  /* the tilted eye looks at the line's end along 45° from the vertical: that sight line crosses the marked top face 5 mm
     (the ruler's thickness × tan 45°) further along, at 7.5 cm. The camera placed on that line shows it by itself. */
  const side = { pos: [K1.X - 0.01, K1.TY + 0.07, K1.Z + 0.24], look: [K1.X - 0.01, K1.TY + 0.03, K1.Z + 0.02], fov: 34, level: true };
  /* the tilted eye: 8 cm to the right of and 8 cm above the line's end (45° along the ruler), 1.5 cm in front; its sight line to the
     line's end crosses the marked top face 5 mm × (8 / 8) = 5 mm along (7.5 cm) and 5 × 1.5 / 8 = 0.9 mm in front of the line, still
     on the ruler (the line is 4 mm in from the edge). Up on the screen is the far side of the table, so the ruler lies across the picture */
  const tilt = { pos: [K1.X + 0.02 + 0.08, K1.TY + 0.0009 + 0.08, K1.Z + LINE_Z + 0.015], look: [K1.X + 0.02, K1.TY + 0.0009, K1.Z + LINE_Z], fov: 30, up: [0, 0, -1], near: 0.01 };
  const k = t < S.A(1) ? 0 : t < S.A(2) ? ease(S.P(1, 0.2, 0.45)) : 1 - ease(S.P(2, 0.0, 0.3));
  const P = W3.frame({ cam: k > 0 ? W3.mix(side, tilt, k) : side, k1: {}, v2: { ruler: true } });
  let s = '', u = figTag('চিত্র ১.১: দৈর্ঘ্য পরিমাপ', 1 - k);
  const [ex, ey] = kp(P, 0.02, 0.0009, LINE_Z), [ox, oy] = kp(P, 0.02 + 0.06, 0.06 + 0.0009, LINE_Z), [rx, ry] = kp(P, 0.02 + RUL.T, RUL.T + 0.001, 0.0285);
  const so = 1 - k;
  if (so > 0.02) { s += eye(ex, 330, 0.75, 0, 18, 0.3 * so);
    if (t >= S.A(1)) { const o = S.P(1, 0.0, 0.15) * so; s += eye(ox, oy, 0.75, -16, 14, o) + `<line x1="${F(ox)}" y1="${F(oy)}" x2="${F(ex)}" y2="${F(ey)}" stroke="${K2C.r.b}" stroke-width="7" stroke-dasharray="14 10" opacity="${o.toFixed(2)}"/>`; } }
  if (t >= S.A(1) && t < S.A(2) && k > 0.95) { const [m7x, m7y] = kp(P, 0.02 + 0.005, RUL.T + 0.001, 0.0285), oc = S.P(1, 0.5, 0.6);
    /* the line's end and the 7.5 cm mark on the near edge of the top face: from this eye they line up */
    s += `<circle cx="${F(ex)}" cy="${F(ey)}" r="26" fill="none" stroke="${K2C.r.b}" stroke-width="7" opacity="${oc.toFixed(2)}"/><circle cx="${F(m7x)}" cy="${F(m7y)}" r="20" fill="none" stroke="${K2C.r.b}" stroke-width="6" opacity="${oc.toFixed(2)}"/>` +
      `<line x1="${F(ex)}" y1="${F(ey)}" x2="${F(m7x)}" y2="${F(m7y)}" stroke="${K2C.r.b}" stroke-width="5" stroke-dasharray="8 8" opacity="${oc.toFixed(2)}"/>`;
    u += labK(ex, ey + 150, '৭.৫ সেমি?', 'r', S.P(1, 0.55, 0.65)) + labK(900, 800, 'হেলানো চোখের জায়গা থেকে', 'b', S.P(1, 0.45, 0.55), 36); s += cross(ex + 220, ey + 150, 40, S.P(1, 0.8, 0.95)); }
  if (t >= S.A(2)) u += `<div class="abs" style="left:0;width:1920px;top:230px;display:flex;justify-content:center;gap:40px;opacity:${S.P(2, 0.3, 0.45).toFixed(2)}">${chip2('চোখ খাড়া: ৭.০ সেমি ✓', 'g', 50)}${chip2('চোখ হেলানো: ৭.৫ সেমি ✗', 'r', 50)}</div>`;
  return { gl: true, svg: s, ui: u };
});
