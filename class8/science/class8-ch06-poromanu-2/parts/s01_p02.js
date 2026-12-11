/* ১খ: what the student has read, as a three-step ladder: class 7 (matter → molecule → atom; water, salt), the start of this chapter
   (proton, neutron, electron, orbits, atomic number), today (electrons per orbit → why and how atoms join). The "?" of class 7 moves up
   the ladder and stops at today's step. */
part('s01_p02', { scene: 1, label: '১খ', title: "আগে যা জেনেছ",
  screen: "নেভি পর্দায় তিন ধাপের সিঁড়ি, বাঁ থেকে ডানে উঠছে: ১ সপ্তম শ্রেণি (হালকা নীল), পাশে পানির অণু আর লবণ ভেঙে Na ও Cl; সঙ্গে বাক্য \"পরমাণু স্বাধীন অবস্থায় থাকতে পারে না...\"; বড় হলুদ প্রশ্নচিহ্ন। ২ এই অধ্যায়ের শুরুতে (হালকা গোলাপি), পাশে ছোট পরমাণু। ৩ আজ (হলুদ); প্রশ্নচিহ্নটা উঠে এসে আজকের ধাপে থামে।" }, [  { c: "উত্তর পেতে পেছনে তাকাই। সপ্তম শ্রেণিতে জেনেছ, পদার্থ ভাঙলে অণু, অণু ভাঙলে পরমাণু।" },
  { c: "পরমাণুরা মিলে অণু গড়ে। কিন্তু কেন মেলে, তা তখন জানা হয়নি।" },
  { c: "এই অধ্যায়ের শুরুতে জেনেছ প্রোটন, নিউট্রন, ইলেকট্রন আর কক্ষপথের কথা।" },
  { c: "আজ জানব কোন কক্ষপথে কয়টি ইলেকট্রন, আর পরমাণু কেন জোড়া লাগে।" }
], function (t, S) {
  let s = bg2() + defs71(), u = '';
  const lit = (t >= S.A(0) ? S.P(0, 0, 0.15) : 0) + (t >= S.A(2) ? S.P(2, 0, 0.15) : 0) + (t >= S.A(3) ? S.P(3, 0, 0.15) : 0);
  const hi = t < S.A(2) ? 0 : t < S.A(3) ? 1 : 2;
  const x0 = 120, y0 = 940;
  u += ladder(x0, y0, lit, hi, 1);
  /* step 1 pictures: water molecule and salt breaking apart (above the first step) */
  if (t < S.A(2)) { s += water7(335, 380, 1.0, S.P(0, 0.3, 0.45)); s += salt7(335, 600, S.P(0, 0.55, 0.85), S.P(0, 0.5, 0.6), 36);
    u += labK(335, 270, 'পানির অণু', 'b', S.P(0, 0.35, 0.45), 42) + labK(335, 690, 'লবণ → Na + Cl', 'b', S.P(0, 0.6, 0.7), 42); }
  if (t >= S.A(1) && t < S.A(2)) u += `<div class="abs" style="left:640px;top:200px;width:1180px;opacity:${S.P(1, 0, 0.12).toFixed(2)}"><div style="background:#1b2b5c;border:4px solid #7FD1FF;border-radius:30px;padding:22px 34px 16px;color:#fff;font-weight:600;font-size:46px;line-height:1.4">দুই বা ততোধিক পরমাণু মিলে অণু গঠন করে।<br><span style="color:${Y};font-weight:700">কিন্তু কেন মেলে?</span></div></div>`;
  /* step 2 picture: a small atom of helium (nucleus 2 p + 2 n, two electrons) */
  if (t >= S.A(2)) s += atom2(785, 470, { np: 2, nn: 2, shells: [2], radii: [95], r: 15, re: 15, ph: t * 0.8 }, S.P(2, 0.3, 0.45) * (t >= S.A(3) ? 0.5 : 1));
  /* the "?" rises from step 1 to step 3 */
  const qx = [335, 785, 1235], qy = [700, 560, 420];
  const k = t < S.A(1) ? 0 : t < S.A(3) ? 0 : ease(S.P(3, 0.4, 0.75)), qo = t < S.A(1) ? 0 : S.P(1, 0.5, 0.6);
  const px = qx[0] + (qx[2] - qx[0]) * k, py = (t >= S.A(3) ? qy[0] + (qy[2] - qy[0]) * k : qy[0]) - 130 * Math.sin(Math.PI * k) - 20;
  if (qo > 0) s += `<text x="${F(px + 220)}" y="${F(py - 120)}" text-anchor="middle" font-family="Hind Siliguri" font-weight="700" font-size="150" fill="${Y}" opacity="${qo.toFixed(2)}">?</text>`;
  return { svg: s, ui: u };
});
