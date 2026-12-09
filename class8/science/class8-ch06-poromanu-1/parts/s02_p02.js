/* ২খ: the solid ball opens: inside, a nucleus of protons and neutrons, and electrons going round (the oxygen atom, 8 + 8, 2 and 6) */
part('s02_p02', { scene: 2, label: '২খ', last: true, title: "পরমাণুর ভেতরে তিন রকম কণা",
  screen: "3D স্টুডিও, ক্রিম পটভূমি। অক্সিজেন পরমাণুর ধূসর নিরেট বল দুই ভাগ হয়ে খুলে যায়; ভেতরে মাঝখানে লাল প্রোটন আর নীল নিউট্রনের গুচ্ছ, চারপাশে সবুজ পথে সবুজ ইলেকট্রন ঘোরে। ক্যামেরা ধীরে চারপাশে ঘোরে (অরবিট)। প্রতিটি কণার নাম বলা হলে তার লেবেল (নিজের রঙে, চিহ্নসহ) আর টিল টার্ম কার্ড।" }, [
  { c: "আসলে পরমাণু অবিভাজ্য নয়, ক্ষুদ্রতম কণাও নয়। এর ভেতরে আছে তিন রকম কণা।" },
  { c: "এক, ইলেকট্রন। এর আধান ঋণাত্মক। এরা ঘোরে বাইরের দিকে।" },
  { c: "দুই, প্রোটন। এর আধান ধনাত্মক। এরা থাকে একেবারে মাঝখানে।" },
  { c: "তিন, নিউট্রন। এর কোনো আধান নেই, এটি আধান নিরপেক্ষ। এরাও থাকে মাঝখানে।" }
], function (t, S) {
  const open = ease(S.P(0, 0.25, 0.75)), a = -0.5 + t * 0.045, ph = t * 0.9;
  const cam = CV81.atom(a, 2.3 - 0.75 * ease(S.P(0, 0.5, 1)) - 0.25 * ease(S.P(2, 0, 0.3)) + 0.25 * ease(S.P(3, 0.7, 1)), 0.25 + 0.4 * ease(S.P(0, 0.5, 1)), 40);
  const P = W3.frame({ cam, v81: { atom: { open, ball: 1 - ease(S.P(0, 0.4, 0.8)), np: 8, nn: 8, shells: [2, 6], ephase: ph, orb: ease(S.P(0, 0.45, 0.9)), nuc: S.P(0, 0.3, 0.6) } } });
  let u = '', s = defs71();
  const A = [Q8.ST.X, Q8.ST.Y, Q8.ST.Z];
  /* label the electron that is nearest the camera on the outer orbit */
  if (t >= S.A(1)) { let best = null; for (let j = 0; j < 6; j++) { const an = ph * 0.7 + j * Math.PI / 3, p = [A[0] + 0.55 * Math.cos(an), A[1], A[2] + 0.55 * Math.sin(an)], q = P(...p); if (!best || q[0] > best[0]) best = q; }
    u += labK(best[0] + 40, best[1] - 70, 'ইলেকট্রন (−)', 'g', S.P(1, 0.05, 0.15), 46); }
  const [nx, ny] = P(A[0], A[1], A[2]);
  if (t >= S.A(2)) u += labK(nx - 230, ny - 110, 'প্রোটন (+)', 'r', S.P(2, 0.05, 0.15), 46);
  if (t >= S.A(3)) u += labK(nx + 230, ny + 110, 'নিউট্রন', 'b', S.P(3, 0.05, 0.15), 46);
  if (t >= S.A(2)) s += `<line x1="${F(nx - 120)}" y1="${F(ny - 80)}" x2="${F(nx - 20)}" y2="${F(ny - 10)}" stroke="#9B2A1F" stroke-width="6" stroke-linecap="round" opacity="${S.P(2, 0.05, 0.15).toFixed(2)}"/>`;
  if (t >= S.A(3)) s += `<line x1="${F(nx + 120)}" y1="${F(ny + 80)}" x2="${F(nx + 25)}" y2="${F(ny + 15)}" stroke="#174F7A" stroke-width="6" stroke-linecap="round" opacity="${S.P(3, 0.05, 0.15).toFixed(2)}"/>`;
  const T = [['ইলেকট্রন', 'Electron'], ['প্রোটন', 'Proton'], ['নিউট্রন', 'Neutron']];
  [1, 2, 3].forEach(i => { if (t >= S.A(i) && t < S.A(i + 1)) { const p = S.P(i, 0.3, 0.42), o = 1 - S.P(i, 0.9, 1); u += termK(T[i - 1][0], T[i - 1][1], p, o, 1480, 860, 0.75); } });
  u += scaleNote(1440, 150, S.P(0, 0.6, 0.8));
  return { gl: true, svg: s, ui: u };
});
