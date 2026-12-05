/* ১ক: the opening puzzle. Warm milk with a spoon of দই, covered at night; by morning the whole bowl has set into দই. Who did it? */
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "ধাঁধা: রাতে দুধ, সকালে দই",
  screen: "রাতের রান্নাঘর, বাল্ব জ্বলছে। টেবিলে স্টিলের বাটিতে কুসুম গরম দুধ, পাশে মাটির ছোট বাটিতে দই। চামচে এক চামচ দই দুধে মেশে, স্টিলের থালার ঢাকনা পড়ে। দেয়ালঘড়ি রাত ১০টা থেকে সকাল ৭টায় ঘোরে, জানালা অন্ধকার থেকে ভোরের আলো। ঢাকনা ওঠে, ক্যামেরা ওপরে উঠে দেখে পুরো বাটি দই। প্রশ্ন-কার্ড।" }, [
  { c: "ধরো, রাতে তুমি এক বাটি কুসুম গরম দুধ নিলে।" },
  { c: "তাতে এক চামচ দই মিশিয়ে ঢাকনা দিয়ে রাখলে।" },
  { c: "সারা রাত কেউ হাত দেয়নি। সকালে ঢাকনা খুলে দেখো, পুরো বাটি জমে দই!" },
  { c: "বাটিতে তো চোখে কিছুই দেখা যায় না। তাহলে সারা রাতে কে দুধকে দই বানাল?", d: 8.0 }
], function (t, S) {
  /* the spoon: dip in the small bowl, lift, carry, lower into the milk, stir, lift out (positions table-local, metres) */
  const SB = [-0.32, 0.12], BB = [0.05, 0.05], sp = S.P(1, 0, 0.6);
  let spoon = null, full = true;
  if (t >= S.A(1) && sp < 1) { const u = sp;
    if (u < 0.15) spoon = [SB[0], 0.12 - 0.08 * ease(u / 0.15), SB[1]];
    else if (u < 0.5) { const k = ease((u - 0.15) / 0.35); spoon = [SB[0] + (BB[0] - SB[0]) * k, 0.12 + 0.06 * Math.sin(Math.PI * k), SB[1] + (BB[1] - SB[1]) * k]; }
    else if (u < 0.85) { const k = (u - 0.5) / 0.35; spoon = [BB[0] + 0.03 * Math.sin(k * 12), 0.055, BB[1] + 0.03 * Math.cos(k * 12)]; full = k < 0.15; }
    else { spoon = [BB[0], 0.055 + 0.1 * ease((u - 0.85) / 0.15), BB[1]]; full = false; } }
  /* the lid: lies beside the bowl, comes down over it at the end of sentence 2, lifts off in sentence 4 */
  const aside = { x: 0.32, y: -0.068, z: -0.17 }, down = S.P(1, 0.62, 0.92), up = S.P(2, 0.58, 0.8);
  let lid;
  if (t < S.A(1) || down <= 0) lid = aside;
  else if (up <= 0) { const k = ease(down); lid = { x: aside.x * (1 - k), y: aside.y * (1 - k) + 0.08 * Math.sin(Math.PI * k), z: aside.z * (1 - k) }; }
  else { const k = ease(up); lid = { x: 0.32 * k, y: 0.12 * Math.sin(Math.PI * Math.min(1, k * 1.2)) + (-0.068) * k, z: -0.17 * k }; }
  /* the night passes: clock 22:00 to 07:00, the window brightens, the bulb goes out */
  const night = S.P(2, 0.03, 0.5), hour = 22 + 9 * ease(night), dawn = cl(night * 1.3 - 0.3);
  const set = t >= S.A(2) ? ease(S.P(2, 0.15, 0.5)) : 0;
  let cam;
  if (t < S.A(1)) cam = W3.mix(CV71.kWide(), CV71.kPair(), ease(S.P(0, 0.35, 1)));
  else if (t < S.A(2)) cam = CV71.kPair();
  else if (t < S.A(3)) cam = S.P(2) < 0.55 ? W3.mix(CV71.kPair(), CV71.kWide(), ease(S.P(2, 0, 0.15))) : W3.mix(CV71.kWide(), W3.mix(CV71.kBowl(0.4, 0.35), CV71.kTop(0.36), ease(S.P(2, 0.8, 1))), ease(S.P(2, 0.55, 0.8)));
  else cam = CV71.kTop(0.36);
  const P = W3.frame({ cam, v71: { kit: { hour, dawn, set, lid, spoon, full } } });
  let u = '';
  if (t >= S.A(2) && S.P(2) < 0.56) { const hh = Math.floor(hour) % 24, h12 = hh % 12 || 12; const [lx, ly] = P(M1.X + 0.85, 2.0 - 0.3, -M1.D / 2 + 0.05); u += labK(lx, ly, `${BN(h12)}টা ${hh >= 19 || hh < 5 ? "(রাত)" : "(সকাল)"}`, 'y', S.P(2, 0, 0.05) * (1 - S.P(2, 0.5, 0.56)), 48); }
  if (t >= S.A(3)) u += card('সারা রাতে কে দুধকে দই বানাল?', S.P(3, 0.35, 0.5), 1, 150, 1200, 64);
  return { gl: true, ui: u };
});
