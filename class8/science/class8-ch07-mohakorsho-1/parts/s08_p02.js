/* ৮খ (beyond the book, approved): the same paper crumpled into a ball falls almost with the stone (the ball reaches about 6 m/s, so in
   1.5 m it is only a little behind). The question for the comments. */
part('s08_p02', { scene: 8, label: '৮খ', last: true, title: "দলা পাকানো কাগজ",
  screen: "একই ঘর: কাগজ দলা পাকিয়ে ছোট বল; পাথর আর কাগজের বল একই উচ্চতায় শূন্যে, একসাথে ছাড়া হয়, প্রায় একসাথে মেঝেতে পড়ে। শেষে প্রশ্ন-কার্ড: কেন এমন হলো? উত্তরটা কমেন্টে লিখে জানাও।" }, [
  { c: "এবার কাগজটা দলা পাকিয়ে ছোট একটা বল বানাও। আবার পাথরের সাথে একসাথে ছাড়ো।" },
  { c: "এবার দুটো প্রায় একসাথে মেঝেতে পড়ে।" },
  { c: "কেন এমন হলো? উত্তরটা কমেন্টে লিখে জানাও।" }
], function (t, S) {
  const td = t < S.A(1) ? -1 : 0.7 * (t - S.A(1)) / 1.0 * 0.5;
  const cam = CV87.tbl([0.2, 0.8, 1.5], [0.2, 0.8, 0.25], 60);
  const P = W3.frame({ cam, v87: { tbl: { show: 'drop', drop: { t: td, crumple: true } } } });
  let s = '', u = '';
  { const X = Q87.TBL + 0.2, V = V87, w = new THREE.Vector3(); [[V.hStone, 'পাথর'], [V.hPaper, 'কাগজ'], [V.hBall, 'কাগজের বল']].forEach(([m, nm], i) => { if (!m.visible) return; m.getWorldPosition(w); const [x, y] = P(w.x, w.y, w.z); s += `<circle cx="${F(x)}" cy="${F(y)}" r="30" fill="none" stroke="${i ? '#fff' : Y}" stroke-width="5"/>`; u += labK(x + (i ? 150 : -120), Math.min(y, 880), nm, 'w', 1, 40); }); void X; }
  if (t >= S.A(1)) u += labK(960, 240, 'প্রায় একসাথে', 'g', S.P(1, 0.5, 0.65), 48) + (t < S.A(2) ? labK(1500, 330, 'ধীরগতিতে', 'w', 1, 40) : '');
  if (t >= S.A(2)) u += card(`<div style="font-size:56px">কেন এমন হলো?<br>উত্তরটা কমেন্টে লিখে জানাও।</div>`, S.P(2, 0, 0.12), 1, 200, 1100, 56);
  return { gl: true, svg: s, ui: u };
});
