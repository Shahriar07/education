/* ৫গ: the reflex on the glowing model of video 2 (my note of 2026-12-12: a light from the hand and back): a blue light runs from the
   fingertip up the arm's nerve into the spinal cord, turns there and a pink light runs straight back to the hand; then, more slowly, a
   blue light climbs the cord to the brain (the pain is felt later). The short path and the long path side by side. */
const W853N = l => [Q852.CNS.X - l.z, CNSY852 + l.y, Q852.CNS.Z + l.x];
part('s05_p03', { scene: 5, label: '৫গ', title: "আলোয় দেখি: মেরুরজ্জুতেই মোড়",
  screen: "অন্ধকার স্টুডিওতে জ্বলজ্বলে স্নায়ুতন্ত্রের মডেল, হাত সামনে। আঙুলে লাল বিন্দু (পিন)। নীল আলো আঙুল থেকে হাতের স্নায়ু বেয়ে মেরুরজ্জুতে; সেখানে হলুদ ঝলক, লেবেল 'প্রতিবর্ত কেন্দ্র'; সঙ্গে সঙ্গে গোলাপি আলো ফিরে হাতে, লেবেল 'ছোট পথ: হাত সরে'। তারপর ধীরে নীল আলো মেরুরজ্জু বেয়ে মস্তিষ্কে, লেবেল 'ব্যথা টের পাও পরে'।" }, [
  { c: "এবার মডেলে দেখো, প্রতিবর্ত ক্রিয়ায় খবর কোন পথে চলে।" },
  { c: "আঙুলে পিন ফুটল। খবর ছুটল হাত থেকে মেরুরজ্জুতে, আর সেখান থেকেই হুকুম ফিরে এল হাতে।" },
  { c: "পথ ছোট, তাই হাত সরে সঙ্গে সঙ্গে।" },
  { c: "আর একটা খবর ধীরে উঠে যায় মস্তিষ্কে। তখন তুমি ব্যথা টের পাও।" }
], function (t, S) {
  let s = '', u = '';
  const X = Q852.CNS.X, Z = Q852.CNS.Z, Y = CNSY852;
  const near = { pos: [X - 0.22, Y - 0.2, Z + 1.05], look: [X - 0.16, Y - 0.25, Z], fov: 40, near: 0.02 };
  const far = { pos: [X - 0.05, Y - 0.2, Z + 1.25], look: [X - 0.1, Y - 0.25, Z], fov: 40, near: 0.02 };
  const cam = W3.mix(near, far, ease(t < S.A(3) ? 0 : S.P(3, 0, 0.5)));
  const k1 = t >= S.A(1) ? S.P(1, 0.25, 0.6) : 0, k2 = t >= S.A(1) ? S.P(1, 0.62, 0.95) : 0, k3 = t >= S.A(3) ? S.P(3, 0.2, 0.95) : 0;
  const pulse = []; if (k1 > 0 && k1 < 1) pulse.push({ r: 'hand-cord', k: k1, c: C852.sens }); if (k2 > 0 && k2 < 1) pulse.push({ r: 'cord-hand', k: k2, c: C852.mot });
  if (k3 > 0 && k3 < 1) pulse.push({ r: 'cord-brain', k: k3, c: C852.sens });
  const P = W3.frame({ cam, sun: [-6, 20, 14], v852: { cns: { men: 0, pulse, shine: k3 >= 0.98 ? 1 : 0, hi: { nerve: pulse.length ? 0.4 : 0 } } } });
  const V = V852, at = l => P(...W853N(l));
  const [fx, fy] = at(V.indexTip);
  if (t >= S.A(1)) { s += `<circle cx="${F(fx)}" cy="${F(fy)}" r="${F(10 + 4 * Math.sin(t * 8))}" fill="#e0453a" opacity="${S.P(1, 0, 0.2).toFixed(2)}"/>`; u += labK(fx - 40, fy + 80, 'পিন ফুটল', 'r', S.P(1, 0.05, 0.2), 42); }
  const [ex, ey] = at(V.armPts[0]);
  if (k1 >= 0.98 && t < S.A(3)) { s += `<circle cx="${F(ex)}" cy="${F(ey)}" r="34" fill="none" stroke="#ffffff" stroke-width="7" opacity="${(1 - S.P(1, 0.6, 0.8) * 0.5).toFixed(2)}"/>`; u += labK(ex + 270, ey - 40, 'প্রতিবর্ত কেন্দ্র', 'cord', 1, 44); }
  if (t >= S.A(2) && t < S.A(3)) u += labK(fx + 60, fy - 150, 'ছোট পথ: হাত সরে', 'g', S.P(2, 0.05, 0.2), 46);
  if (t >= S.A(3)) { const [bx, by] = at(V.brain.position.clone().add(new THREE.Vector3(0, 0.05, 0))); u += labK(bx + 300, by, 'ব্যথা টের পাও পরে', 'sens', S.P(3, 0.6, 0.75), 46); }
  return { gl: true, svg: s, ui: u };
});
