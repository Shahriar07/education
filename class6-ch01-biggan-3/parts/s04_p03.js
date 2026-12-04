/* ৪গ: how to read a measuring cylinder: upright on a flat place; the eye level with the water. The camera goes to three eyes:
   above, below, level. From an eye at angle th above the water, the line through the far edge of the water top (z = -RI) meets the
   front marks (z = +RO) at y_w + (RO + RI) tan th: 20 degrees gives 15 mm, about 19 ml on the 250 ml cylinder (0.80 mm per ml) */
part('s04_p03', { scene: 4, label: '৪গ', last: true, title: "চোখ পানির সমান উঁচুতে",
  screen: "সমান টেবিলে সোজা মাপচোঙ, ২০০ মিলি। ক্যামেরা নিজে তিন চোখের জায়গায় যায়: ওপর থেকে (লেবেল: ভুল, প্রায় ২২০), নিচ থেকে (ভুল, প্রায় ১৮০), তারপর পানির সমান উঁচুতে (ঠিক: ২০০ মিলি, সবুজ টিক)। কোণে ছোট চোখের চিহ্ন: কোথা থেকে দেখছি।" }, [
  { c: "মাপচোঙ রাখবে সমান জায়গায়, একদম সোজা করে।" },
  { c: "ওপর থেকে তাকালে পানির পিঠ অন্য দাগে দেখায়। নিচ থেকে তাকালেও ভুল দাগ।" },
  { c: "চোখ রাখো পানির ঠিক সমান উঁচুতে। তখনই ঠিক পাঠ, দুইশো মিলিলিটার।" }
], function (t, S) {
  const x = 0, yW = MC.Y0 + mlH(250, 200), th = 20 * Math.PI / 180, D = 0.2;
  const eye = sg => ({ pos: [K6.X + x, K6.TY + yW + sg * D * Math.tan(th), K6.Z + D], look: [K6.X + x, K6.TY + yW, K6.Z], fov: 30, near: 0.02 });
  const wide = CV3.bench(0, 0.5, 0.14, 36);
  let cam, which = 0;
  if (t < S.A(1)) cam = wide;
  else if (t < S.A(2)) { const h = S.P(1, 0, 1); if (h < 0.62) { cam = W3.mix(wide, eye(1), ease(cl(h / 0.2))); which = 1; } else { cam = W3.mix(eye(1), eye(-1), ease(cl((h - 0.62) / 0.12))); which = 2; } }
  else { cam = W3.mix(eye(-1), eye(0), ease(S.P(2, 0, 0.25))); which = 3; }
  const P = W3.frame({ cam, v3: { bench: { mc: [{ cap: 250, x, z: 0, ml: 200 }] } } });
  let s = '', u = '';
  const RO = MC[250].RI + MC.WALL, RI = MC[250].RI, err = (RO + RI) * Math.tan(th), dml = err / mlH(250, 1);
  if (t < S.A(1)) u += labQ(960, 250, 'সমান জায়গায়, সোজা', Q3.num, S.P(0, 0.3, 0.45), 52);
  if (which === 1 || which === 2) { const sg = which === 1 ? 1 : -1, o = which === 1 ? S.P(1, 0.22, 0.32) : S.P(1, 0.76, 0.84);
    const [mx, my] = bq(P, x, yW + sg * err, RO + 0.001);
    s += `<line x1="${F(mx - 150)}" y1="${F(my)}" x2="${F(mx + 150)}" y2="${F(my)}" stroke="#FF6B5E" stroke-width="8" stroke-dasharray="16 10" opacity="${o.toFixed(2)}"/>` + cross(mx + 230, my, 26, o);
    u += labQ(mx - 330, my, (sg > 0 ? 'ওপর থেকে: প্রায় ' : 'নিচ থেকে: প্রায় ') + BN(Math.round((200 + sg * dml) / 5) * 5), '#FF6B5E', o, 48); }
  if (which === 3) { const [mx, my] = bq(P, x, yW, RO + 0.001), o = S.P(2, 0.35, 0.5);
    s += `<line x1="${F(mx - 150)}" y1="${F(my)}" x2="${F(mx + 150)}" y2="${F(my)}" stroke="${Q3.len}" stroke-width="8" opacity="${o.toFixed(2)}"/>` + tick(mx + 240, my, 26, S.P(2, 0.55, 0.7));
    u += labQ(mx - 330, my, 'সমান থেকে: ২০০ মিলি', Q3.vol, o, 48); }
  if (which > 0) { const lb = ['', 'চোখ ওপরে', 'চোখ নিচে', 'চোখ পানির সমান'][which]; u += whoTag(lb, 1); }
  return { gl: true, svg: s, ui: u };
});
