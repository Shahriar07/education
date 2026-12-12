/* ৭খ: around us, city: water from the roof tank runs down the pipe to the kitchen tap with no pump (blue dots along the pipe's own
   points, V87.pipePts) */
part('s07_p02', { scene: 7, label: '৭খ', title: "শহরে: ছাদের ট্যাংকের পানি",
  screen: "শহরের পাঁচতলা বাড়ি: ছাদে নীল পানির ট্যাংক, সামনের দেয়াল বেয়ে সাদা পাইপ নিচে নামে; পাইপ ধরে নীল ফোঁটা নিচের দিকে চলে। লেবেল 'নামাতে পাম্প লাগে না', ট্যাগ 'অভিকর্ষ'।" }, [
  { c: "শহরে বাড়ির ছাদে পানির ট্যাংক থাকে। সেখান থেকে পানি পাইপ বেয়ে নিচের তলার কলে আসে।" },
  { c: "পাম্প পানিকে উপরে তোলে, কিন্তু নিচে নামাতে কোনো পাম্প লাগে না।" },
  { c: "পানি নিচে নামে পৃথিবীর অভিকর্ষে।" }
], function (t, S) {
  const cam = W3.mix(CV87.roof([9, 14, 12], [1.6, 14.5, -5], 46), CV87.roof([10, 9, 20], [0.5, 9.0, -4], 50), ease(S.P(0, 0.3, 0.9)));
  const P = W3.frame({ cam, v87: { roof: {} } });
  let s = '', u = '';
  const pts = V87.pipePts, L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]); L.push(d); tot += d; }
  const at = k => { let d = k * tot, i = 0; while (i < L.length - 1 && d > L[i]) { d -= L[i]; i++; } const q = d / L[i], a = pts[i], b = pts[i + 1]; return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, a[2] + (b[2] - a[2]) * q]; };
  for (let j = 0; j < 9; j++) { const k = ((t * 0.12 + j / 9) % 1); s += dot3(P, at(k), '#7FD1FF', 13, 1); }
  const [tx, ty] = P(Q87.ROOF + 2.4, 16.5, -7.0); u += labK(tx, ty - 60, 'ট্যাংক', 'w', 1, 42);
  const [kx, ky] = P(Q87.ROOF + 2.4, 4.0, -2.6); u += labK(kx + 160, ky, 'নিচের কল', 'w', 1, 42);
  if (t >= S.A(1)) u += labK(560, 260, 'নামাতে পাম্প লাগে না', 'b', S.P(1, 0.3, 0.45), 46);
  if (t >= S.A(2)) { const [mx, my] = P(Q87.ROOF + 2.4, 9, -2.48); s += farrow(mx - 80, my - 90, mx - 80, my + 80, S.P(2, 0, 0.15)); u += labK(mx - 260, my, 'অভিকর্ষ', 'p', S.P(2, 0, 0.15), 48); }
  return { gl: true, svg: s, ui: u };
});
