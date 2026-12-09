/* ৫চ: fig 9.8, measured. A ruler on the table: the lit candle is 15 cm in front of the glass and the second candle 15 cm
   behind it (each count reaches 15 before the narration says it). Then the second candle is taken away and a raised open
   hand is held there: the image of the flame sits on the tip of the index finger, as if the finger were burning. */
part('s05_p06', { scene: 5, label: '৫চ', last: true, title: "চিত্র ৯.৮: দূরত্ব মাপা, আঙুলে শিখা",
  screen: "একই কাচ ও মোমবাতি, টেবিলে স্কেল। সবুজ দাগ মোমবাতি থেকে কাচ পর্যন্ত: ০ থেকে ১৫ সেমি; তারপর কাচ থেকে পেছনের মোমবাতি: ১৫ সেমি। তারপর দ্বিতীয় মোমবাতি সরে যায়, তার জায়গায় একটা খোলা হাত ওঠে; শিখার প্রতিবিম্ব তর্জনীর মাথায়: মনে হয় আঙুল জ্বলছে।" }, [
  { c: "এবার স্কেল দিয়ে মাপো। সামনের মোমবাতি কাচ থেকে ১৫ সেন্টিমিটার দূরে।", d: 6.6 },
  { c: "আর পেছনেরটাও ঠিক ১৫ সেন্টিমিটার! দুটো দূরত্ব সমান।" },
  { c: "মজার ব্যাপার, দ্বিতীয় মোমবাতির জায়গায় আঙুল ধরলে মনে হবে আঙুলটাই জ্বলছে!", d: 7.4 }
], function (t, S) {
  const hand = t >= S.A(2) + 0.6, up = ease(S.P(2, 0.15, 0.45));
  const tip = [GL.X - GL.D, GL.TOP + GL.FLAME - 0.012, 0], at = [tip[0] + 0.012, tip[1] - 0.085 - 0.12 * (1 - up), tip[2] + 0.015];
  const P = W3.frame({ cam: C9F.gl(), t, dim: 0.7, sunK: 0, bg: '#0a0c12', gl: { a: [GL.D, 0], b: t < S.A(2) + 0.3 ? [-GL.D, 0] : null, img: 1, ruler: [GL.X + 0, 0.06] },
    hands: hand ? [{ n: 'open', at, y: [0, 1, 0], z: [-1, 0, 0] }] : [] });
  V9F.A.userData.fl.visible = V9F.A.userData.core.visible = V9F.A.userData.gl.visible = true; V9F.L.intensity = 0.9;
  let s = '', u = '';
  u += `<div class="abs" style="left:50px;top:150px"><span class="fig">চিত্র ৯.৮</span></div>`;
  /* the two distances along the ruler, in green, each counted up before it is said */
  const y = GL.TOP + 0.004, z = 0.06, g1 = ease(S.P(0, 0.2, 0.6)), g2 = ease(S.P(1, 0.0, 0.3));
  if (g1 > 0) { s += path3(P, [[GL.X, y, z], [GL.X + GL.D * g1, y, z]], '#6BD66B', 10, '', 1); const [x, yy] = P(GL.X + GL.D / 2, y, z + 0.03); u += t9b(x + 30, yy + 60, BN(Math.round(15 * g1)) + ' সেমি', '#6BD66B', 1, 60); }
  if (g2 > 0) { s += path3(P, [[GL.X, y, z], [GL.X - GL.D * g2, y, z]], '#6BD66B', 10, '', 1); const [x, yy] = P(GL.X - GL.D / 2, y, z + 0.03); u += t9b(x - 40, yy + 60, BN(Math.round(15 * g2)) + ' সেমি', '#6BD66B', 1, 60); }
  if (hand) { const [x, yy] = P(...tip); u += lab(x - 230, yy - 30, 'আঙুল জ্বলছে!', 'move', S.P(2, 0.55, 0.7)); }
  return { gl: true, svg: s, ui: u };
});
