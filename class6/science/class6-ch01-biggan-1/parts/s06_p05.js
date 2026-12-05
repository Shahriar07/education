/* ৬ঙ: case 3: a number alone means nothing; number + unit */
part('s06_p05', { scene: 6, label: '৬ঙ', title: "ঘটনা ৩: সংখ্যা + একক",
  screen: "শ্রেণিকক্ষ; মেঝের এক দেয়াল থেকে অন্য দেয়াল পর্যন্ত গোলাপি মাপের রেখা, লেবেল '১০'। প্রশ্ন: কীসের ১০? হাত, ফুট, মিটার? তারপর '১০ মিটার'। কার্ড: পরিমাপ = সংখ্যা + একক (সংখ্যা হলুদ, একক গোলাপি)।" }, [
  { c: "কেউ বলল, শ্রেণিকক্ষটা দশ লম্বা। দশ কী? হাত, ফুট, না মিটার?", d: 6.0 },
  { c: "দশ মিটার বললে তবেই অর্থ হয়।" },
  { c: "তাই পরিমাপ প্রকাশ করতে লাগে একটি সংখ্যা আর একটি একক।" }
], function (t, S) {
  /* the classroom (zones1.js K3) is 10 m from wall to wall along the board */
  const C = { X: K3.X, W: K3.W, D: K3.D }, P = W3.frame({ cam: { pos: [C.X, 2.25, 3.8], look: [C.X, 1.0, -4], fov: 62, level: true }, cls: true });
  const [ax, ay] = P(C.X - C.W / 2 + 0.02, 1.04, -C.D / 2 + 0.03), [bx, by] = P(C.X + C.W / 2 - 0.02, 1.04, -C.D / 2 + 0.03);   /* along the board wall, on the top of the green dado, wall to wall: 10 m */
  let s = `<line x1="${F(ax)}" y1="${F(ay)}" x2="${F(bx)}" y2="${F(by)}" stroke="#0f1b3d" stroke-width="14" stroke-linecap="round"/><line x1="${F(ax)}" y1="${F(ay)}" x2="${F(bx)}" y2="${F(by)}" stroke="${Q1.len}" stroke-width="8" stroke-linecap="round"/>`, u = badgeCase(3, 1);
  const mx = (ax + bx) / 2, my = (ay + by) / 2;
  u += t < S.A(1) ? labQ(mx, my + 55, '১০', Y, S.P(0, 0.05, 0.15)) : `<div class="abs" style="left:${F(mx)}px;top:${F(my + 55)}px"><span class="lab" style="background:${Y};color:#1a1a2e">১০ <span style="background:${Q1.len};border-radius:18px;padding:2px 12px">মিটার</span></span></div>`;
  if (t < S.A(1)) u += card('কীসের ১০? হাত? ফুট? মিটার?', S.P(0, 0.4, 0.55), 1, 160, 1000, 58);
  if (t >= S.A(2)) u += `<div class="abs" style="left:0;width:1920px;top:180px;display:flex;justify-content:center;opacity:${S.P(2, 0.1, 0.25).toFixed(2)}"><div style="background:rgba(15,27,61,.94);border:3px solid #33488c;border-radius:36px;padding:26px 50px 18px;font-size:68px;font-weight:700;color:#fff">পরিমাপ = <span style="color:${Y}">সংখ্যা</span> + <span style="color:${Q1.len}">একক</span></div></div>`;
  return { gl: true, svg: s, ui: u };
});
