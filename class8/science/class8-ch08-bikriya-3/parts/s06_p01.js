/* ৬ক: case 1: salt water: ions, current flows, the bulb lights = electrolyte; case 2: sugar water: no ions, the bulb stays dark =
   non-electrolyte. Same circuit for both. Term cards. */
part('s06_p01', { scene: 6, label: '৬ক', first: true, title: "লবণ-পানি আর চিনি-পানি",
  screen: "পাশাপাশি দুটি বিকার, একই রকম বর্তনী (দণ্ড, তার, কোষ, বাল্ব): বাঁয়ে লবণ-পানি, ডানে চিনি-পানি। লবণ-পানির বাল্ব জ্বলে, চিনি-পানিরটা জ্বলে না। ট্যাগ: 'আয়ন আছে' (সবুজ টিক), 'আয়ন নেই' (লাল ক্রস); টার্ম কার্ড: তড়িৎবিশ্লেষ্য / Electrolyte, তড়িৎ-অবিশ্লেষ্য / Non-electrolyte।" }, [
  { c: "এবার দুটি পাত্র নাও, একটায় লবণ-পানি, আরেকটায় চিনি-পানি। দুটোতে একই রকম বর্তনী।" },
  { c: "লবণ-পানিতে আয়ন আছে, তাই বিদ্যুৎ চলে, বাল্ব জ্বলে। এমন পদার্থকে বলে তড়িৎবিশ্লেষ্য।" },
  { c: "চিনি-পানিতে আয়ন নেই, তাই বাল্ব জ্বলে না। এমন পদার্থকে বলে তড়িৎ-অবিশ্লেষ্য।" }
], function (t, S) {
  let s = '', u = '';
  const lit = t >= S.A(1) ? cl((t - S.A(1) - 0.5) / 0.6) : 0;
  const P = W3.frame({ cam: CV88.lab([0.5, 1.32, 0.62], [0.5, 0.94, -0.04], 40), v88: { lab: { show: ['two'], twoLit: lit } } });
  let r = tag3(P, [Q88.LAB + 0.33, Q88.BENCH + 0.04, 0], -260, 60, 'লবণ-পানি', 'b', S.P(0, 0.3, 0.45), 44); s += r.s; u += r.u;
  r = tag3(P, [Q88.LAB + 0.67, Q88.BENCH + 0.04, 0], 260, 60, 'চিনি-পানি', 'o', S.P(0, 0.5, 0.65), 44); s += r.s; u += r.u;
  if (t >= S.A(1)) { const [x] = P(Q88.LAB + 0.33, Q88.BENCH, 0); u += labK(x, 220, 'আয়ন আছে', 'g', S.P(1, 0.2, 0.35) * (t >= S.A(2) ? 0.85 : 1), 44); s += tickBig(x + 190, 220, S.P(1, 0.3, 0.45));
    if (t < S.A(2)) u += termK('তড়িৎবিশ্লেষ্য', 'Electrolyte', S.P(1, 0.6, 0.75), 1, 960, 800); }
  if (t >= S.A(2)) { const [x] = P(Q88.LAB + 0.67, Q88.BENCH, 0); u += labK(x, 220, 'আয়ন নেই', 'r', S.P(2, 0.2, 0.35), 44); s += crossBig(x + 190, 220, S.P(2, 0.3, 0.45));
    u += termK('তড়িৎ-অবিশ্লেষ্য', 'Non-electrolyte', S.P(2, 0.6, 0.75), 1, 960, 800); }
  return { gl: true, svg: s, ui: u };
});
