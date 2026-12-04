/* ৫ঘ: the opening puzzle asked again in full; the small uneven stone (12 cm³): 40 -> 52; a bolt with a nut (5 cm³): 40 -> 45.
   Each is lowered on a thread; the level is found from its volume (as a prism of the object's height) */
part('s05_p04', { scene: 5, label: '৫ঘ', title: "এবড়োখেবড়ো পাথরের আয়তন",
  screen: "প্রশ্ন-কার্ড আবার: এবড়োখেবড়ো পাথর কতটা জায়গা নেয়? দুটি মাপচোঙে ৪০ মিলি। বাঁয়েরটায় সুতায় বাঁধা ছোট এবড়োখেবড়ো পাথর ডোবে: ৫২ মিলি; ক্যামেরা বাঁ থেকে ডানে সরে; ডানেরটায় লোহার নাট-বল্টু: ৪৫ মিলি। হিসাব: ৫২ − ৪০ = ১২ ঘন সেমি; ৪৫ − ৪০ = ৫ ঘন সেমি।" }, [
  { c: "এবার সেই প্রশ্ন: এবড়োখেবড়ো পাথর কতটা জায়গা নেয়? স্কেল দিয়ে তো মাপা যায় না।", d: 7.0 },
  { c: "একই কাজ করি। ছোট পাথরটা ডোবালে পানি চল্লিশ থেকে বাহান্নতে ওঠে। পাথরের আয়তন বারো ঘন সেন্টিমিটার।" },
  { c: "একটা লোহার নাট-বল্টু ডোবালে পানি ওঠে পঁয়তাল্লিশে। এর আয়তন পাঁচ ঘন সেন্টিমিটার।" }
], function (t, S) {
  const xs = FIG14.xL, xb = FIG14.xR, Hs = 0.03, Hb = 0.032;
  const ys = 0.15 - 0.145 * ease(S.P(1, 0.05, 0.45)), yb = 0.15 - 0.145 * ease(S.P(2, 0.05, 0.45));
  const ls = sinkLevel(100, 40, 12e-6 / Hs, Hs, ys), lb = sinkLevel(100, 40, 5e-6 / Hb, Hb, yb);
  const cam = t < S.A(1) ? CV3.bench(0, 0.75, 0.17, 34) : t < S.A(2) ? W3.mix(CV3.bench(0, 0.75, 0.17, 34), CV3.bench(xs, 0.5, 0.14, 34), ease(S.P(1, 0, 0.3))) : W3.mix(CV3.bench(xs, 0.5, 0.14, 34), CV3.bench(xb, 0.5, 0.14, 34), ease(S.P(2, 0, 0.3)));
  const hs = Math.max(FIG14.TOP, MC.Y0 + ys + Hs + 0.05), hb = Math.max(FIG14.TOP, MC.Y0 + yb + Hb + 0.05);
  const bench = { mc: [{ cap: 100, x: xs, z: 0, ml: levelMl(100, ls) }, { cap: 100, x: xb, z: 0, ml: levelMl(100, lb) }],
    stone: { x: xs, y: MC.Y0 + ys, z: 0, rot: 0.6 }, bolt: { x: xb, y: MC.Y0 + yb, z: 0 },
    threads: [[[xs, MC.Y0 + ys + Hs, 0], [xs, hs, 0]], [[xb, MC.Y0 + yb + Hb, 0], [xb, hb, 0]]] };
  const hands = t < S.A(2) ? [hookHand(xs, hs, 0)] : [hookHand(xb, hb, 0)];
  const P = W3.frame({ cam, hands, v3: { bench } });
  let s = '', u = '';
  if (t < S.A(1) + 0.5) u += card('এবড়োখেবড়ো পাথর কতটা জায়গা নেয়?', S.P(0, 0.05, 0.2), 1 - S.P(1, 0, 0.12), 130, 1200, 60);
  const row = (k, a, v, o) => calc(80, 140 + k * 90, [[cq(a, Q3.vol), cq(v, Q3.vol), o]], 1, 50, 240);
  if (t >= S.A(1)) { u += panelN(60, 120, 840, 200, S.P(1, 0.4, 0.5)); u += row(0, 'পাথর', '৫২ − ৪০ = ১২ ঘন সেমি', S.P(1, 0.55, 0.7)); }
  if (t >= S.A(2)) u += row(1, 'নাট-বল্টু', '৪৫ − ৪০ = ৫ ঘন সেমি', S.P(2, 0.55, 0.7));
  return { gl: true, svg: s, ui: u };
});
