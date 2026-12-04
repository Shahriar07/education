/* ৪খ: both glasses measured in 250 ml measuring cylinders: 200 ml each. The wrong idea fails (red cross), the right one (green tick). Term card */
part('s04_p02', { scene: 4, label: '৪খ', title: "মাপচোঙে মেপে দেখি",
  screen: "দুটো ২৫০ মিলির মাপচোঙ। সরু গ্লাসের পানি একটায়, চওড়া গ্লাসের পানি অন্যটায় ঢালা হয়; দুটোতেই ২০০ মিলি; দাগে জুম ইন, আবার জুম আউট। লেবেল 'লম্বা গ্লাসে বেশি' লাল ক্রস, 'দুটোতেই ২০০ মিলি' সবুজ টিক। টার্ম কার্ড মাপচোঙ / Measuring cylinder।" }, [
  { c: "সত্যিই কি তাই? দুই গ্লাসের পানি মাপচোঙে ঢেলে দেখি।" },
  { c: "সরু গ্লাসের পানি দুইশো মিলিলিটার। চওড়া গ্লাসের পানিও দুইশো মিলিলিটার।" },
  { c: "তাহলে পানি সমানই। সরু গ্লাসে শুধু উঁচু দেখায়।" },
  { c: "তরলের আয়তন মাপার এই দাগ কাটা পাত্রকে বলে মাপচোঙ।" }
], function (t, S) {
  const xa = -0.07, xb = 0.07;
  const f1 = t < S.A(0) ? 0 : S.P(0, 0.35, 0.95), f2 = t < S.A(1) ? 0 : S.P(1, 0.0, 0.45);
  const m1 = 200 * ease(f1), m2 = 200 * ease(f2);
  let cam;
  if (t < S.A(1)) cam = CV3.bench(0, 0.55, 0.13, 34);
  else if (t < S.A(1) + 0.55 * (S.A(2) - S.A(1))) cam = W3.mix(CV3.bench(0, 0.55, 0.13, 34), CV3.mark(xa, 0, 250, 200, 0.2, 32), ease(S.P(1, 0.3, 0.55)));
  else cam = W3.mix(CV3.mark(xa, 0, 250, 200, 0.2, 32), CV3.bench(0, 0.55, 0.13, 34), ease(S.P(1, 0.75, 1)));
  const bench = { mc: [{ cap: 250, x: xa, z: 0, ml: m1 }, { cap: 250, x: xb, z: 0, ml: m2 }],
    glasses: { narrow: { x: -0.25, z: 0.02, ml: 200 - m1 }, wide: { x: 0.25, z: 0.02, ml: 200 - m2 } } };
  if (f1 > 0 && f1 < 1) bench.stream = { a: [xa - 0.03, 0.24, 0], b: [xa, MC.Y0 + mlH(250, m1), 0], w: 0.003 };
  if (f2 > 0 && f2 < 1) bench.stream = { a: [xb + 0.03, 0.24, 0], b: [xb, MC.Y0 + mlH(250, m2), 0], w: 0.003 };
  const P = W3.frame({ cam, v3: { bench } });
  let s = '', u = '';
  if (t >= S.A(1)) { [[xa, S.P(1, 0.15, 0.3)], [xb, S.P(1, 0.6, 0.75)]].forEach(([x, o]) => { const [sx, sy] = bq(P, x, MC.Y0 + mlH(250, 200), 0.022); u += labQ(sx, sy - 70, '২০০ মিলি', Q3.vol, o * (t < S.A(3) ? 1 : 0.5), 52); }); }
  if (t >= S.A(2) && t < S.A(3) + 0.5) { const o = 1 - S.P(3, 0, 0.12);
    u += `<div class="abs" style="left:160px;top:150px;opacity:${o.toFixed(2)}">${'<span class="lab name" style="font-size:48px;transform:none;display:inline-block">লম্বা গ্লাসে বেশি</span>'}</div>`;
    u += `<div class="abs" style="left:1240px;top:150px;opacity:${(o * S.P(2, 0.4, 0.55)).toFixed(2)}">${'<span class="lab name" style="font-size:48px;transform:none;display:inline-block">দুটোতেই ২০০ মিলি</span>'}</div>`;
    s += `<g opacity="${o.toFixed(2)}">` + cross(640, 185, 34, S.P(2, 0.1, 0.25)) + tick(1760, 185, 30, S.P(2, 0.5, 0.65)) + `</g>`; }
  if (t >= S.A(3)) u += termCardW('মাপচোঙ', 'Measuring cylinder', S.P(3, 0.3, 0.5), 1, 960, 330, 0.9);
  return { gl: true, svg: s, ui: u };
});
