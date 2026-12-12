/* ৫ঘ: the path of চিত্র ৫.৩ on the glowing model (my note of 2026-12-12: "a light from the hand to the head and back to the hand"):
   a blue light runs from a fingertip up the arm's nerve, into the spinal cord and up to the brain; the brain glows; a pink light runs
   back down the same way to the hand. The camera starts at the hand and pulls back to the whole model as the light climbs. */
const W852 = l => [Q852.CNS.X - l.z, CNSY852 + l.y, Q852.CNS.Z + l.x];
part('s05_p04', { scene: 5, label: '৫ঘ', last: true, title: "আলোয় দেখি: হাত থেকে মস্তিষ্কে, আবার হাতে",
  screen: "অন্ধকার স্টুডিওতে জ্বলজ্বলে স্নায়ুতন্ত্রের মডেল, পাশ থেকে; ক্যামেরা হাতের কাছ থেকে পিছিয়ে পুরো মডেল দেখায়। আঙুলের ডগা থেকে নীল আলো হাতের স্নায়ু বেয়ে মেরুরজ্জুতে, তারপর উপরে মস্তিষ্কে; লেবেল 'খবর: অনুভূতিবাহী স্নায়ু'। মস্তিষ্ক জ্বলে ওঠে। তারপর গোলাপি আলো একই পথে নেমে হাতে ফেরে; লেবেল 'হুকুম: আজ্ঞাবাহী স্নায়ু'।" }, [
  { c: "এবার পুরো পথটা এই মডেলে আলো দিয়ে দেখি।" },
  { c: "ধরো, আঙুলে কিছু ছুঁলো। খবর ছুটল অনুভূতিবাহী স্নায়ু ধরে, হাত থেকে মেরুরজ্জু হয়ে মস্তিষ্কে।" },
  { c: "মস্তিষ্ক ঠিক করল কী করতে হবে।" },
  { c: "হুকুম ফিরে এল আজ্ঞাবাহী স্নায়ু ধরে, মস্তিষ্ক থেকে মেরুরজ্জু হয়ে হাতে।" }
], function (t, S) {
  let s = '', u = '';
  const X = Q852.CNS.X, Z = Q852.CNS.Z, Y = CNSY852;
  const back = ease(t < S.A(1) ? 0 : S.P(1, 0, 0.7));
  const near = { pos: [X - 0.22, Y - 0.2, Z + 1.05], look: [X - 0.16, Y - 0.25, Z], fov: 40, near: 0.02 };
  const far = { pos: [X - 0.05, Y - 0.2, Z + 1.25], look: [X - 0.1, Y - 0.25, Z], fov: 40, near: 0.02 };
  const cam = W3.mix(near, far, back);
  const up = t >= S.A(1) && t < S.A(2) ? S.P(1, 0.05, 0.92) : 0, dn = t >= S.A(3) ? S.P(3, 0.05, 0.85) : 0;
  const pulse = []; if (up > 0) pulse.push({ r: 'hand-brain', k: up, c: C852.sens }); if (dn > 0) pulse.push({ r: 'brain-hand', k: dn, c: C852.mot });
  const glow = t >= S.A(2) && t < S.A(3) ? 0.5 + 0.5 * Math.sin((t - S.A(2)) * 6) : t >= S.A(3) ? Math.max(0, 1 - (t - S.A(3)) * 0.8) : 0;
  const P = W3.frame({ cam, sun: [-6, 20, 14], v852: { cns: { men: 0, pulse, shine: glow, hi: { nerve: up > 0 || dn > 0 ? 0.4 : 0 } } } });
  const V = V852;
  const at = l => P(...W852(l));
  { const [x, y] = at(V.indexTip); u += labK(x - 150, y + 70, 'আঙুল', 'w', 1, 42); }
  if (t >= S.A(1)) { const [x, y] = at(V.brain.position.clone().add(new THREE.Vector3(0, 0.05, 0))); u += labK(x - 230, y - 20, 'মস্তিষ্ক', nkey('cer'), S.P(1, 0.4, 0.5), 44);
    const [cx, cy] = at(V.cordPts[12]); u += labK(cx + 260, cy, 'মেরুরজ্জু', nkey('cord'), S.P(1, 0.4, 0.5), 44); }
  if (up > 0) u += labK(1460, 920 - 60, 'খবর: অনুভূতিবাহী স্নায়ু', nkey('sens'), S.P(1, 0.1, 0.2), 46);
  if (t >= S.A(2) && t < S.A(3)) u += labK(1460, 860, 'মস্তিষ্ক ঠিক করে', nkey('cer'), S.P(2, 0, 0.15), 46);
  if (dn > 0) u += labK(1460, 860, 'হুকুম: আজ্ঞাবাহী স্নায়ু', nkey('mot'), S.P(3, 0.05, 0.15), 46);
  return { gl: true, svg: s, ui: u };
});
