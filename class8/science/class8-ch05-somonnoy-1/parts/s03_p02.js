/* ৩খ: gibberellin: three stem pieces in vials (dwarf, dwarf with gibberellin, ordinary); the treated one's internodes lengthen past
   the ordinary one; a seed in a dish with the drop sprouts */
part('s03_p02', { scene: 3, label: '৩খ', title: "জিব্বেরেলিন",
  screen: "স্টুডিওর টেবিলে তিনটি কাচের শিশিতে কাণ্ডের টুকরো, গাঢ় দাগগুলো পর্ব: বাঁয়ে খাটো, মাঝে খাটো + জিব্বেরেলিন (শিশির পানি টিল রঙের), ডানে সাধারণ। মাঝেরটার পর্বমধ্য দিনে দিনে লম্বা হয়ে সাধারণটার চেয়েও উঁচু। ক্যামেরা নিচ থেকে উপরে প্যান করে। সামনে কাচের ডিশে ভেজা টিস্যুতে দুটি শুকনো বীজ; ডানেরটায় টিল ফোঁটা পড়ে, তা থেকে সাদা মূল বের হয়। শেষে টার্ম কার্ড জিব্বেরেলিন / Gibberellin।" }, [
  { c: "এবার জিব্বেরেলিন। পাশাপাশি খাটো জাতের দুটো কাণ্ডের টুকরো। দাগগুলো পর্ব, দুই দাগের মাঝের অংশ পর্বমধ্য।" },
  { c: "মাঝেরটায় জিব্বেরেলিন দেওয়া হলো। দেখো, এর পর্বমধ্যগুলো লম্বা হচ্ছে।" },
  { c: "খাটো কাণ্ডটা এখন ডানের সাধারণ কাণ্ডের চেয়েও লম্বা।" },
  { c: "শুকনো বীজে দিলে জিব্বেরেলিন বীজের সুপ্তাবস্থা কাটায়। বীজ অঙ্কুরিত হয়।" }
], function (t, S) {
  const grow = t >= S.A(1) ? ease(S.P(1, 0.25, 1)) : 0, drop = t >= S.A(3) ? S.P(3, 0.05, 0.3) : 0, sprout = t >= S.A(3) ? ease(S.P(3, 0.3, 0.85)) : 0;
  let cam;
  if (t < S.A(3)) cam = W3.mix(CV85B.stu([0.08, 0.86, 0.7], [0, 0.84, -0.05], 36), CV85B.stu([0.08, 0.95, 1.0], [0, 0.9, -0.05], 38), ease(cl((t - S.A(1)) / (S.A(2) - S.A(1)))));
  else cam = W3.mix(CV85B.stu([0.08, 0.95, 1.0], [0, 0.9, -0.05], 38), CV85B.stu([0.05, 0.98, 0.5], [0, 0.78, 0.2], 32), ease(S.P(3, 0, 0.3)));
  const P = W3.frame({ cam, v85b: { stu: { gib: { grow, drop, sprout } } } });
  let s = '', u = '';
  const st = V85B.gibStems; if (st && st[0].top !== undefined && t < S.A(3)) {
    [['খাটো', 'w'], ['খাটো + জিব্বেরেলিন', 't'], ['সাধারণ', 'w']].forEach(([nm, k], i) => { const x = [-0.26, 0, 0.26][i], [lx, ly] = P(Q85B.STU + x, 0.76, 0.03); u += labK(lx, Math.min(ly + 60, 900), nm, k, i === 1 ? (t >= S.A(1) ? S.P(1, 0, 0.15) : 0) : S.P(0, 0.1, 0.25), 42); });
    /* node and internode labels on the dwarf stem */
    const n0 = st[0].nodes[0], nn = new THREE.Vector3(); n0.getWorldPosition(nn); const [nx, ny] = P(nn.x, nn.y, nn.z);
    u += labK(nx - 230, ny, 'পর্ব', 'w', S.P(0, 0.5, 0.62) * (t < S.A(1) ? 1 : 0), 42); s += t < S.A(1) ? arrow2(nx - 150, ny, nx - 18, ny, S.P(0, 0.5, 0.62), '#55607a') : '';
    const m = st[0].segs[3], mm = new THREE.Vector3(); m.getWorldPosition(mm); const [ix, iy] = P(mm.x, mm.y, mm.z);
    u += labK(ix - 260, iy - 10, 'পর্বমধ্য', 'w', S.P(0, 0.75, 0.87) * (t < S.A(1) ? 1 : 0), 42); s += t < S.A(1) ? arrow2(ix - 150, iy - 10, ix - 18, iy - 4, S.P(0, 0.75, 0.87), '#55607a') : '';
    if (t >= S.A(1)) u += labK(1720, 90, 'দিন ' + BN(1 + Math.floor(3.99 * grow)), 'y', S.P(1, 0.2, 0.25), 50);
    if (t >= S.A(2)) { const y2 = Math.max(st[1].top, st[2].top) + 0.776, [ax, ay] = P(Q85B.STU - 0.1, st[2].top + 0.776, -0.05), [bx] = P(Q85B.STU + 0.36, 0, -0.05);
      s += `<line x1="${F(ax)}" y1="${F(ay)}" x2="${F(bx)}" y2="${F(ay)}" stroke="#F0705F" stroke-width="6" stroke-dasharray="10 10" opacity="${S.P(2, 0.1, 0.3).toFixed(2)}"/>`; void y2; } }
  if (t >= S.A(3)) { const [sx, sy] = P(Q85B.STU + 0.03, 0.78, 0.2), [dx, dy] = P(Q85B.STU - 0.03, 0.78, 0.2);
    u += labK(sx + 120, sy - 120, 'জিব্বেরেলিন দেওয়া', 't', S.P(3, 0.05, 0.2), 42); u += labK(dx - 120, dy + 110, 'শুকনো বীজ', 'w', S.P(3, 0.15, 0.3), 42);
    u += termK('জিব্বেরেলিন', 'Gibberellin', S.P(3, 0.75, 0.88), 1, 960, 300, 0.85); }
  return { gl: true, svg: s, ui: u };
});
