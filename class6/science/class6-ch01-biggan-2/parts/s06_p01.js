/* ৬ক (চিত্র ১.১): the eye straight above the line's end; the camera then goes to that eye and looks straight down: 7.0 cm */
part('s06_p01', { scene: 6, label: '৬ক', first: true, title: "চিত্র ১.১: চোখ ঠিক জায়গায়",
  screen: "টেবিলে সাদা কাগজে সরল রেখা, ওপরে ৫ মিমি পুরু স্বচ্ছ রুলার, শূন্য দাগ রেখার শুরুতে। ওপরে চোখ, রেখার শেষ বিন্দুর ঠিক ওপরে; খাড়া বিন্দুরেখা। তারপর ক্যামেরা সেই চোখের জায়গায় উঠে একদম ওপর থেকে দেখে: রেখার শেষ মাথা ঠিক ৭ সেমির দাগের নিচে; লেবেল ৭.০ সেমি (সবুজ), সবুজ টিক। নীরব ট্যাগ চিত্র ১.১।" }, [
  { c: "এবার মাপার কৌশল। কাগজে একটা সরল রেখা টেনে ওপরে রুলার রাখি। রেখাটা কত লম্বা?" },
  { c: "চোখ রাখি রেখার শেষ মাথার ঠিক ওপরে, খাড়াভাবে। ওপর থেকে দেখলে রেখার শেষ মাথা সাত সেন্টিমিটারের দাগে। তাহলে রেখাটা সাত সেন্টিমিটার।" }
], function (t, S) {
  /* the line runs from x = -0.05 (the ruler's 0 mark) to x = +0.02: 7.0 cm. Marks are on the ruler's top face, 5 mm above the paper */
  const side = { pos: [K1.X - 0.01, K1.TY + 0.07, K1.Z + 0.24], look: [K1.X - 0.01, K1.TY + 0.03, K1.Z + 0.02], fov: 34, level: true };
  const top = { pos: [K1.X + 0.02, K1.TY + 0.16, K1.Z + LINE_Z], look: [K1.X + 0.02, K1.TY, K1.Z + LINE_Z], fov: 30, up: [0, 0, -1], near: 0.01 };   /* straight down; the far side of the table is up on the screen */
  const k = t < S.A(1) ? 0 : ease(S.P(1, 0.25, 0.5));
  const P = W3.frame({ cam: k > 0 ? W3.mix(side, top, k) : side, k1: {}, v2: { ruler: true } });
  let s = '', u = figTag('চিত্র ১.১: দৈর্ঘ্য পরিমাপ', S.P(0, 0.05, 0.2));
  const [ex, ey] = kp(P, 0.02, 0.0009, LINE_Z), o = t < S.A(1) ? 0 : S.P(1, 0.0, 0.15) * (1 - S.P(1, 0.25, 0.35));
  s += eye(ex, 330, 0.75, 0, 18, o) + `<line x1="${F(ex)}" y1="380" x2="${F(ex)}" y2="${F(ey)}" stroke="${K2C.g.b}" stroke-width="7" stroke-dasharray="14 10" opacity="${o.toFixed(2)}"/>`;
  if (k >= 1) { const [mx, my] = kp(P, 0.02, RUL.T + 0.001, 0.0285); s += `<circle cx="${F(ex)}" cy="${F(ey)}" r="26" fill="none" stroke="${K2C.g.b}" stroke-width="7" opacity="${S.P(1, 0.5, 0.6).toFixed(2)}"/>`;
    u += labK(ex, ey + 110, '৭.০ সেমি', 'g', S.P(1, 0.6, 0.7)) + labK(900, 800, 'চোখের জায়গা থেকে, একদম ওপর থেকে', 'b', S.P(1, 0.5, 0.6), 36); s += tick(ex + 230, ey + 110, 40, S.P(1, 0.75, 0.9)); }
  return { gl: true, svg: s, ui: u };
});
