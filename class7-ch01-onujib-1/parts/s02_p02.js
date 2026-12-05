/* ২খ: into the eyepiece: the drop of pond water is full of tiny living things. Term card অণুজীব */
function pondField(t, r) {
  let s = '';
  s += spirogyra(-r * 0.95 + 8 * Math.sin(t * 0.3), -r * 0.45, 9, 120, 46, 0.12);
  s += spirogyra(-r * 0.2, r * 0.48 + 6 * Math.sin(t * 0.4), 7, 110, 42, -0.25);
  s += amoeba(r * 0.42 + 10 * Math.sin(t * 0.25), -r * 0.2, 110, t);
  s += amoeba(-r * 0.45, r * 0.08, 80, t + 3);
  [[0.1, -0.55, 0.4], [0.62, 0.35, -0.8], [-0.1, 0.1, 1.2], [0.3, 0.62, 0.2], [-0.7, 0.55, -0.3]].forEach(([a, b, ang], i) => s += bacillus(a * r + 30 * Math.sin(t * 0.7 + i), b * r + 20 * Math.cos(t * 0.6 + i), 64, 24, ang + 0.2 * Math.sin(t * 0.5 + i), 1, 'b'));
  [[0.75, -0.2], [-0.3, -0.75], [0.05, 0.8]].forEach(([a, b], i) => s += cocChain(a * r + 10 * Math.sin(t + i), b * r, 4, 13, 0.5 + i, 1));
  return `<g transform="translate(960,520)">${s}</g>`;
}
part('s02_p02', { scene: 2, label: '২খ', title: "অণুবীক্ষণে এক ফোঁটা পানি: অণুজীব",
  screen: "ক্যামেরা অণুবীক্ষণ যন্ত্রের অভিনেত্রের ওপর দিয়ে নেমে ভেতরে ঢোকে; গোল আলোকিত দৃশ্যে পুকুরের পানির ছবি: সুতার মতো শৈবাল, আকার বদলানো অ্যামিবা, দণ্ড আর গোল দানার মতো ব্যাকটেরিয়া, সব ধীরে নড়ছে। \"আকার অনুযায়ী নয়\"। টার্ম কার্ড অণুজীব / Microorganism, তারপর একটি লেখা: অধিকাংশের কোষে সুগঠিত নিউক্লিয়াস নেই।" }, [
  { c: "এবার চোখ রাখো অণুবীক্ষণ যন্ত্রে।" },
  { c: "দেখো! এক ফোঁটা পানিতে কত কিছু নড়ছে। এগুলো খুব ছোট ছোট জীবের ছবি।" },
  { c: "যেসব জীব খালি চোখে দেখা যায় না, দেখতে অণুবীক্ষণ যন্ত্র লাগে, তাদের বলে অণুজীব।" },
  { c: "এদের বেশিরভাগের কোষে সুগঠিত নিউক্লিয়াস নেই।" }
], function (t, S) {
  const k0 = S.P(0, 0, 0.8);
  if (k0 < 1) {
    const cam = k0 < 0.45 ? W3.mix(CV71.lOrbit(0.35, 0.42, 0.3), CV71.lEye(0.45), ease(k0 / 0.45)) : CV71.lEye(0.45 * (1 - ease((k0 - 0.45) / 0.55)) + 0.008);
    W3.frame({ cam, v71: { lab: { drop: true } } });
    const o = cl((k0 - 0.8) / 0.2);
    return { gl: true, svg: defs71() + (o > 0 ? `<rect width="1920" height="1080" fill="#fffdf2" opacity="${o.toFixed(2)}"/>` : ''), ui: '' };
  }
  const r = 380 + 40 * ease(S.P(0, 0.8, 1));
  let s = defs71() + eyeView(r, pondField(t, r)), u = '';
  if (t >= S.A(1)) u += notScale(1480, 880, S.P(1, 0.3, 0.45));
  if (t >= S.A(2)) u += termK('অণুজীব', 'Microorganism', S.P(2, 0.45, 0.6), 1 - S.P(3, 0, 0.12), 960, 260);
  if (t >= S.A(3)) u += card('অধিকাংশ অণুজীবের কোষে সুগঠিত নিউক্লিয়াস নেই', S.P(3, 0.05, 0.25), 1, 120, 1300, 56);
  return { svg: s, ui: u };
});
