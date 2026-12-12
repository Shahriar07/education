/* ৮ক: নিজে করো: a small stone and a piece of paper held at the same height (no hands: they wait in the air), let go together:
   the stone lands at √(2×1.5/9.8) = 0.55 s, the paper about 1.5 s later, swaying (terminal speed about 1 m/s). */
part('s08_p01', { scene: 8, label: '৮ক', first: true, title: "নিজে করো: পাথর ও কাগজ",
  screen: "ব্যানার 'নিজে করো'। উপকরণ: ছোট পাথর বা কয়েন, এক টুকরো কাগজ। ধাপ ১: দুটোকে একই উচ্চতায় ধরো (জিনিস দুটো শূন্যে স্থির, হাত আঁকা নয়); ধাপ ২: একসাথে ছাড়ো। পড়ার ঘর, পাশ থেকে: পাথর আগে মেঝেতে, কাগজ দুলে দুলে পরে। ফল: পাথর আগে।" }, [
  { c: "নিজে করো। লাগবে একটা ছোট পাথর বা কয়েন, আর এক টুকরো কাগজ।" },
  { c: "দুটোকে একই উচ্চতায় ধরো, তারপর একসাথে ছেড়ে দাও।" },
  { c: "কী দেখলে? পাথর আগে মেঝেতে পড়ে, কাগজ দুলে দুলে পরে।" }
], function (t, S) {
  const td = t < S.A(1) ? -1 : (t - S.A(1) - 2.2);
  let s = '', u = '';
  if (t < S.A(1)) { u = banner2('নিজে করো', S.P(0, 0, 0.2), 1, 150, '✎') + prow(380, null, `উপকরণ: ছোট পাথর বা কয়েন, এক টুকরো কাগজ`, 'w', S.P(0, 0.3, 0.45), 260, 1400, 50); return { svg: bg2(), ui: u }; }
  const cam = CV87.tbl([0.2, 0.8, 1.5], [0.2, 0.8, 0.25], 60);
  const P = W3.frame({ cam, v87: { tbl: { show: 'drop', drop: { t: td } } } });
  { const X = Q87.TBL + 0.2, V = V87, w = new THREE.Vector3(); [[V.hStone, 'পাথর'], [V.hPaper, 'কাগজ'], [V.hBall, 'কাগজের বল']].forEach(([m, nm], i) => { if (!m.visible) return; m.getWorldPosition(w); const [x, y] = P(w.x, w.y, w.z); s += `<circle cx="${F(x)}" cy="${F(y)}" r="30" fill="none" stroke="${i ? '#fff' : Y}" stroke-width="5"/>`; u += labK(x + (i ? 150 : -120), Math.min(y, 880), nm, 'w', 1, 40); }); void X; }
  u += prow(200, '১', `একই উচ্চতায় ধরো,<br>একসাথে ছাড়ো`, 'y', S.P(1, 0, 0.15) * (t >= S.A(2) ? 0.85 : 1), 60, 600, 44);
  if (t >= S.A(2)) u += prow(400, '২', `ফল: পাথর আগে,<br>কাগজ পরে`, 'g', S.P(2, 0.3, 0.45), 60, 600, 44);
  return { gl: true, svg: s, ui: u };
});
