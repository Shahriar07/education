/* ৩ঘ: the opening puzzle answered: 5 ft 4 in = 64 in = 162.6 cm, about 1 m 63 cm */
part('s03_p04', { scene: 3, label: '৩ঘ', last: true, title: "ধাঁধার উত্তর",
  screen: "দরজার চৌকাঠে আবার লাল দাগ আর ফিতা; ফিতার সেমি ধারে লাল দাগ ১৬২.৬-এ। পাশে প্যানেলে পদ পদ করে: ৬৪ ইঞ্চি × ২.৫৪ = ১৬২.৬ সেমি ≈ ১ মিটার ৬৩ সেমি।" }, [
  { c: "তাহলে ফরমে তোমার উচ্চতা কীভাবে লিখবে? এক ইঞ্চি সমান দুই দশমিক পাঁচ চার সেন্টিমিটার।" },
  { c: "চৌষট্টি ইঞ্চি গুণ দুই দশমিক পাঁচ চার, সমান একশো বাষট্টি দশমিক ছয় সেন্টিমিটার। মানে প্রায় এক মিটার তেষট্টি সেন্টিমিটার।" }
], function (t, S) {
  const P = W3.frame({ cam: C2.door(), k1: {}, v2: { door: true } });
  let s = '', u = '';
  const tx = K1.X + DOOR.X + DOOR.W / 2 + 0.11, [cx, cy] = P(tx + 0.015, 1.626, -2.43);
  s += `<circle cx="${F(cx)}" cy="${F(cy)}" r="26" fill="none" stroke="#c0392b" stroke-width="6" opacity="${S.P(1, 0.5, 0.65).toFixed(2)}"/>`;
  /* left column right-aligned, then "=", then the right column: the = signs stand one under another */
  u += panel(1000, 190, 880, 580, 1);
  const row = (y, L, op, R, o) => o > 0 ? `<div class="abs" style="left:1020px;top:${y}px;width:840px;display:grid;grid-template-columns:240px 50px 550px;white-space:nowrap;align-items:center;opacity:${cl(o).toFixed(2)}"><div style="text-align:right">${L}</div><div style="text-align:center">${op2(op, 50)}</div><div>${R}</div></div>` : '';
  u += row(230, chip2('১ ইঞ্চি', 'g', 46), '=', chip2('২.৫৪ সেমি', 'g', 46), S.P(0, 0.45, 0.65));
  if (t >= S.A(1)) {
    u += row(370, chip2('৬৪ ইঞ্চি', 'g', 44), '=', `<span style="font-size:50px;font-weight:700;color:#0f1b3d">(</span>${chip2('৬৪', 'y', 42)}<span style="font-size:50px;font-weight:700;color:#55607a"> × </span>${chip2('২.৫৪', 'y', 42)}<span style="font-size:50px;font-weight:700;color:#0f1b3d">)</span> ${chip2('সেমি', 'g', 42)}`, S.P(1, 0.0, 0.2));
    u += row(490, '', '=', chip2('১৬২.৬ সেমি', 'g', 48), S.P(1, 0.35, 0.5));
    u += row(610, '', '≈', chip2('১ মিটার ৬৩ সেমি', 'y', 50), S.P(1, 0.65, 0.8));
  }
  return { gl: true, svg: s, ui: u };
});
