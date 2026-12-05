/* ৫ক: চিত্র ১.১, the bacteriophage, built part by part as each is named, then turned (3D model in a picture frame) */
part('s05_p01', { scene: 5, label: '৫ক', first: true, title: "চিত্র ১.১: ব্যাকটেরিওফাজ ভাইরাস",
  screen: "ক্রিম স্টুডিওতে ছবির ফ্রেম, ভেতরে ব্যাকটেরিওফাজের 3D ছবি অংশ অংশ করে আসে, প্রতিটির নামের সাথে লেবেল: মাথা (প্রোটিন) বেগুনি, DNA হলুদ, কলার, লেজ, স্পর্শক তন্তু। শেষে ছবিটা ধীরে আধা পাক ঘোরে। ওপরে নীরব ট্যাগ \"চিত্র ১.১\"।" }, [
  { c: "এটা একটা পরিচিত ভাইরাসের ছবি, ব্যাকটেরিওফাজ। এসো, অংশ অংশ করে দেখি।" },
  { c: "ওপরে মাথা, আমিষ দিয়ে তৈরি।" },
  { c: "মাথার ভেতরে প্যাঁচানো ডিএনএ।" },
  { c: "মাথার নিচে কলার, তার নিচে লেজ।" },
  { c: "আর লেজের নিচে ছড়ানো স্পর্শক তন্তু।" }
], function (t, S) {
  const show = t < S.A(1) ? [] : t < S.A(2) ? ['head'] : t < S.A(3) ? ['head', 'dna'] : t < S.A(4) ? ['head', 'dna', 'collar', 'tail'] : ['head', 'dna', 'collar', 'tail', 'fibres'];
  if (t < S.A(1)) show.push('head', 'dna', 'collar', 'tail', 'fibres');
  const ry = t < S.A(1) ? 0.6 * Math.sin(t * 0.6) : t < S.A(4) ? 0.25 : 0.25 + Math.PI * ease(S.P(4, 0.3, 1));
  const P = W3.frame({ cam: CV71.phage(1.55), v71: { phage: { ry, show } } });
  let u = figTag('চিত্র ১.১: একটি ব্যাকটেরিওফাজ ভাইরাস কণিকা', S.P(0, 0, 0.1)), s = '';
  const Y0 = M7.Y, at = (y, x = 0) => P(M7.X + x, Y0 + y, M7.Z);
  const L = [['মাথা (প্রোটিন)', 'v', 1, 0.36, 0.09], ['DNA', 'y', 2, 0.3, 0.0], ['কলার', 'w', 3, 0.142, 0.03], ['লেজ', 'v', 3, 0.04, 0.03], ['স্পর্শক তন্তু', 'v', 4, -0.12, 0.17]];
  L.forEach(([n, k, i, y, dx], j) => { const p = S.P(i, j === 3 ? 0.5 : 0.1, j === 3 ? 0.65 : 0.25), q = t >= S.A(4) ? 1 - S.P(4, 0.25, 0.35) * 0 : 1; if (p <= 0) return;
    const [ax, ay] = at(y, dx), lx = 1360, ly = ay;
    s += `<line x1="${F(ax)}" y1="${F(ay)}" x2="${lx - 30}" y2="${F(ly)}" stroke="#55607a" stroke-width="5" opacity="${(p * q).toFixed(2)}"/><circle cx="${F(ax)}" cy="${F(ay)}" r="8" fill="#55607a" opacity="${(p * q).toFixed(2)}"/>`;
    u += `<div class="abs" style="left:${lx}px;top:${F(ly)}px;opacity:${(p * q).toFixed(2)}"><span style="display:inline-flex;transform:translateY(-50%)">${chip2(n, k, 46)}</span></div>`; });
  if (t >= S.A(4)) { const o = S.P(4, 0.25, 0.32); u = u.replace(/opacity:1\.00">(<span style="display:inline-flex;transform:translateY\(-50%\)">)/g, `opacity:${(1 - o * 0.0).toFixed(2)}">$1`); }
  return { gl: true, svg: s, ui: u };
});
