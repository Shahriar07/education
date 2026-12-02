/* ৬খ: the eye tilted 45°: through the 5 mm thick ruler it reads 7.5 cm */
part('s06_p02', { scene: 6, label: '৬খ', title: "চিত্র ১.১: হেলানো চোখ",
  screen: "একই রুলার; চোখ ডানে ৪৫° হেলানো; দৃষ্টিরেখা রেখার শেষ বিন্দু থেকে রুলারের ওপরের পৃষ্ঠ পার হয়ে ৭.৫ সেমির দাগে (লাল ক্রস)। শেষে দুটো পাশাপাশি: খাড়া চোখ ৭.০ (টিক), হেলানো ৭.৫ (ক্রস)।" }, [
  { c: "কিন্তু চোখ পাশ থেকে হেলিয়ে দেখলে কী হয়?", d: 4.5 },
  { c: "রুলারটা একটু পুরু। তাই হেলানো চোখ রেখার শেষ মাথা বরাবর দেখে পাশের দাগ: সাড়ে সাত সেন্টিমিটার। এটা ভুল।" },
  { c: "তাই মাপার সময় চোখ রাখতে হয় ঠিক দাগের ওপরে।" }
], function (t, S) {
  /* sight line at 45° from the vertical: it crosses the marked face 5 mm (the ruler's thickness) further along: 7.0 + 0.5 = 7.5 cm */
  const P = W3.frame({ cam: { pos: [K1.X - 0.01, K1.TY + 0.07, K1.Z + 0.24], look: [K1.X - 0.01, K1.TY + 0.03, K1.Z + 0.02], fov: 34, level: true }, k1: {}, v2: { ruler: true } });
  let s = '', u = figTag('চিত্র ১.১: দৈর্ঘ্য পরিমাপ');
  const [ex, ey] = kp(P, 0.02, 0.0009, 0.03), [rx, ry] = kp(P, 0.02 + RUL.T, RUL.T + 0.0008, 0.0285), [ox, oy] = kp(P, 0.02 + 0.06, 0.06 + 0.0009, 0.03);
  if (t >= S.A(0)) { s += eye(ex, 330, 0.75, 0, 18, t >= S.A(1) ? 0.3 : 1) ; }
  if (t >= S.A(1)) { const o = S.P(1, 0.05, 0.25); s += eye(ox, oy, 0.75, -16, 14, o) + `<line x1="${F(ox)}" y1="${F(oy)}" x2="${F(ex)}" y2="${F(ey)}" stroke="${K2C.r.b}" stroke-width="7" stroke-dasharray="14 10" opacity="${o.toFixed(2)}"/>`;
    s += `<circle cx="${F(rx)}" cy="${F(ry)}" r="14" fill="none" stroke="${K2C.r.b}" stroke-width="6" opacity="${S.P(1, 0.4, 0.55).toFixed(2)}"/>`;
    u += labK(rx + 200, ry - 80, '৭.৫ সেমি?', 'r', S.P(1, 0.5, 0.65)); s += cross(1600, 330, 40, S.P(1, 0.8, 0.95)); }
  if (t >= S.A(2)) u += `<div class="abs" style="left:0;width:1920px;top:230px;display:flex;justify-content:center;gap:40px;opacity:${S.P(2, 0.1, 0.3).toFixed(2)}">${chip2('চোখ খাড়া: ৭.০ সেমি ✓', 'g', 50)}${chip2('চোখ হেলানো: ৭.৫ সেমি ✗', 'r', 50)}</div>`;
  return { gl: true, svg: s, ui: u };
});
