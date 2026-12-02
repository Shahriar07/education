/* ৬ক (চিত্র ১.১): measuring a line with the eye straight above the mark: 7.0 cm */
part('s06_p01', { scene: 6, label: '৬ক', first: true, title: "চিত্র ১.১: চোখ ঠিক জায়গায়",
  screen: "টেবিলে সাদা কাগজে সরল রেখা, ওপরে ৫ মিমি পুরু কাঠের রুলার, শূন্য দাগ রেখার শুরুতে। ওপরে চোখ, রেখার শেষ বিন্দুর ঠিক ওপরে; খাড়া বিন্দুরেখা; পাঠ ৭.০ সেমি (সবুজ), সবুজ টিক। নীরব ট্যাগ চিত্র ১.১।" }, [
  { c: "এবার মাপার কৌশল। কাগজে একটা সরল রেখা টেনে ওপরে রুলার রাখি। রেখাটা কত লম্বা?" },
  { c: "চোখ রাখি রেখার শেষ মাথার ঠিক ওপরে, খাড়াভাবে। তাহলে পড়া যায় সাত সেন্টিমিটার।" }
], function (t, S) {
  /* the line runs from x = -0.05 (the ruler's 0 mark) to x = +0.02: 7.0 cm. Marks are on the ruler's top face, 5 mm above the paper */
  const P = W3.frame({ cam: { pos: [K1.X - 0.01, K1.TY + 0.07, K1.Z + 0.24], look: [K1.X - 0.01, K1.TY + 0.03, K1.Z + 0.02], fov: 34, level: true }, k1: {}, v2: { ruler: true } });
  let s = '', u = figTag('চিত্র ১.১: দৈর্ঘ্য পরিমাপ', S.P(0, 0.05, 0.2));
  const [ex, ey] = kp(P, 0.02, 0.0009, 0.03), [tx, ty] = kp(P, 0.02, RUL.T + 0.0008, 0.0285);
  if (t >= S.A(1)) { const o = S.P(1, 0.05, 0.25); s += eye(ex, 330, 0.75, 0, 18, o) + `<line x1="${F(ex)}" y1="380" x2="${F(ex)}" y2="${F(ey)}" stroke="${K2C.g.b}" stroke-width="7" stroke-dasharray="14 10" opacity="${o.toFixed(2)}"/>`;
    u += labK(ex + 180, ty - 40, '৭.০ সেমি', 'g', S.P(1, 0.5, 0.65)); s += tick(1600, 330, 40, S.P(1, 0.7, 0.85)); }
  return { gl: true, svg: s, ui: u };
});
