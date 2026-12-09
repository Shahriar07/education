/* ৮খ: the second reading 200 ml, the difference = the stone's volume; the camera comes down from above to level with the water */
part('s08_p02', { scene: 8, label: '৮খ', last: true, title: "নিজে করো: ফল",
  screen: "ক্যামেরা জগের ওপর থেকে নেমে পানির সমান উঁচুতে: পাঠ ২০০ মিলি। নেভি প্যানেলে হিসাব: আয়তন = ২০০ − ১৫০ = ৫০ মিলি = ৫০ ঘন সেমি। প্রশ্ন-কার্ড: কেন পানি উঠল? কমেন্টে লিখে জানাও। সতর্কতা: কাচের জগ হলে সাবধানে ধরো।" }, [
  { c: "পানি উঠল দুইশো মিলিলিটারে। দুই পাঠের পার্থক্যই পাথরের আয়তন।" },
  { c: "দুইশো বিয়োগ দেড়শো, পঞ্চাশ ঘন সেন্টিমিটার।" },
  { c: "কেন পানি উঠল? উত্তরটা কমেন্টে লিখে জানাও। কাচের জগ হলে সাবধানে ধরবে।" }
], function (t, S) {
  const J = jugSet(0.005), yW = K1.TY + 0.004 + J.h;
  const above = { pos: [K1.X, yW + 0.22, K1.Z + 0.14], look: [K1.X, yW, K1.Z], fov: 34, near: 0.02 };
  const level = { pos: [K1.X, yW, K1.Z + 0.2], look: [K1.X, yW, K1.Z], fov: 30, near: 0.02 };
  const wide = { pos: [K1.X - 0.14, K1.TY + 0.17, K1.Z + 0.55], look: [K1.X - 0.14, K1.TY + 0.13, K1.Z], fov: 34, level: true };
  const cam = t < S.A(1) ? W3.mix(above, level, ease(S.P(0, 0.05, 0.55))) : W3.mix(level, wide, ease(S.P(1, 0, 0.3)));
  const P = W3.frame(Object.assign({ cam }, J));
  let u = '', s = '';
  if (t < S.A(1)) { const [x, y] = P(K1.X, yW, K1.Z + JR); u += labQ(x - 300, y, '২০০ মিলি', Q3.vol, S.P(0, 0.55, 0.7), 56); }
  else { u += panelN(1040, 160, 820, 330, S.P(1, 0, 0.12));
    u += calc(1050, 200, [[cq('আয়তন', Q3.vol), cq('২০০', Q3.vol) + ' − ' + cq('১৫০', Q3.vol), S.P(1, 0.1, 0.3)], ['', cq('৫০ মিলি', Q3.vol), S.P(1, 0.4, 0.55)], ['', cq('৫০ ঘন সেমি', Q3.vol), S.P(1, 0.65, 0.8)]], 1, 54, 230); }
  if (t >= S.A(2)) { u += card('কেন পানি উঠল? উত্তরটা কমেন্টে লিখে জানাও।', S.P(2, 0.05, 0.2), 1, 560, 1300, 54);
    u += `<div class="abs" style="left:60px;top:150px;opacity:${S.P(2, 0.55, 0.7).toFixed(2)}"><span style="display:inline-block;background:rgba(15,27,61,.94);border:5px solid #FF6B5E;border-radius:26px;padding:12px 26px 6px;color:#fff;font-size:46px;font-weight:700"><span style="color:#FF6B5E">⚠</span> কাচের জগ হলে সাবধানে ধরবে</span></div>`; }
  return { gl: true, svg: s, ui: u };
});
