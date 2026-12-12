/* ৬খ: case 2, air: Nuha (a friend, named only) lets a 50 g stone and a piece of paper go together from the roof (15 m): the stone lands
   in 1.75 s, the paper sways down at about 1 m/s and lands about 15 s later. On the paper: weight down (pink), air resistance up
   (orange, nearly as long); on the stone the air is tiny. */
part('s06_p02', { scene: 6, label: '৬খ', title: "কেস ২: বাতাসের বাধা",
  screen: "কেস ২ শিরোনাম। শহরের গলি, পাঁচতলা বাড়ির ছাদের কিনার: পাথর আর কাগজ একসাথে ছাড়া হয় (মানুষ আঁকা নয়)। পাথর ১.৭৫ সে-এ মাটিতে; কাগজ দুলে দুলে ধীরে নামে। কাগজের উপর নিচে গোলাপি 'অভিকর্ষ', উপরে কমলা 'বাতাসের বাধা' তীর। শেষে লেবেল 'বাতাস না থাকলে একসাথে পড়ত'।" }, [
  { c: "কেস দুই: বাতাসের বাধা। তোমার বন্ধু নুহা পাঁচতলার ছাদ থেকে একটা পাথর আর এক টুকরো কাগজ একসাথে ছাড়ল।" },
  { c: "পাথর দুই সেকেন্ডের আগেই মাটিতে পড়ল। কাগজ দুলতে দুলতে অনেক পরে নামল।" },
  { c: "দুটোর g তো একই। তাহলে কাগজ দেরি করল কেন? কারণ কাগজের উপর বাতাসের বাধা অনেক বেশি।" },
  { c: "বাতাস না থাকলে পাথর আর কাগজ একসাথে পড়ত।" }
], function (t, S) {
  let s = '', u = '';
  const td = t < S.A(1) ? -1 : t - S.A(1);
  const cam = W3.mix(CV87.roof([5, 15.8, 9], [0, 15.2, -2.55], 46), CV87.roof([7, 8.2, 26], [-4.5, 8.0, -2.55], 46), ease(S.P(1, 0, 0.25)));
  const P = W3.frame({ cam, v87: { roof: { t: td } } });
  u += banner2('কেস ২: বাতাসের বাধা', 1, 1, 120, '২');
  const X = DROP87.x, Z = DROP87.z;
  const ys = td < 0 ? 16.08 : DROP87.stone(td), pp = td < 0 ? { y: 16.07, x: 0 } : DROP87.paper(td);
  const [sx, sy] = P(X - 0.2, ys, Z + 0.15), [px, py] = P(X + 0.2 + pp.x, pp.y, Z + 0.2);
  s += `<circle cx="${F(sx)}" cy="${F(sy)}" r="24" fill="none" stroke="${Y}" stroke-width="5"/><circle cx="${F(px)}" cy="${F(py)}" r="30" fill="none" stroke="#fff" stroke-width="5"/>`;
  u += labK(sx - 140, Math.min(sy, 800), 'পাথর', 'w', 1, 40) + labK(px + 150, Math.min(py, 800), 'কাগজ', 'w', 1, 40);
  if (td > 1.75 && t < S.A(2)) u += labK(sx - 140, Math.min(sy, 800) - 70, `${BN('১.৭৫')} সে`, 'v', S.P(1, 0.2, 0.3), 40);
  if (t >= S.A(2) && pp.y > 0.5) { const o = S.P(2, 0.45, 0.6), yy = Math.min(py, 760);
    s += farrow(px, yy + 40, px, yy + 160, o) + farrow(px, yy - 40, px, yy - 150, o, 'air');
    u += labK(px + 220, yy + 110, 'অভিকর্ষ', 'p', o, 40) + labK(px + 240, yy - 110, 'বাতাসের বাধা', 'o', o, 40); }
  if (t >= S.A(3)) u += labK(960, 300, 'বাতাস না থাকলে একসাথে পড়ত', 'w', S.P(3, 0.05, 0.2), 48);
  return { gl: true, svg: s, ui: u };
});
