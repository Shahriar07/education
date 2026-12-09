/* ৬খ: case 2: their masses differ, so they are easy to tell apart: a protium model against a deuterium model on the balance;
   the heavier side goes down (models; beyond the book, approved) */
part('s06_p02', { scene: 6, label: '৬খ', title: "কেস ২: ভর আলাদা, তাই সহজে চেনা যায়",
  screen: "পরীক্ষাগারের দাঁড়িপাল্লা, পাশ থেকে। বাঁ পাল্লায় প্রোটিয়ামের নিউক্লিয়াস (একটি লাল প্রোটন), ডানে ডিউটেরিয়ামের (লাল প্রোটন ও নীল নিউট্রন)। ডান দিক ধীরে নেমে যায়, কাঁটা সরে। ক্যামেরা কাঁটায় জুম করে, ফিরে আসে। নম্বর ২ দেওয়া কার্ড: ভর দিয়ে শনাক্ত।" }, [
  { c: "দুই, এদের ভর আলাদা। দাঁড়িপাল্লার এক পাশে প্রোটিয়ামের নিউক্লিয়াস, অন্য পাশে ডিউটেরিয়ামের নিউক্লিয়াস রাখো।" },
  { c: "ডিউটেরিয়ামের দিকটা নেমে যায়। এর ভর প্রায় দ্বিগুণ।" },
  { c: "তাই ভর দেখে আইসোটোপগুলোকে সহজেই আলাদা করে চেনা যায়।" }
], function (t, S) {
  const L = S.P(0, 0.4, 0.5) > 0 ? ['p'] : [], R = S.P(0, 0.6, 0.7) > 0 ? ['p', 'n'] : [];
  /* the beam turns until a pan touches the stop: here 9° (a model, not to scale) */
  const tilt = t >= S.A(1) ? 0.157 * ease(S.P(1, 0, 0.4)) : 0;
  let cam = t < S.A(1) ? W3.mix(CV81.balRoom(), CV81.bal(0.95, 0.36), ease(S.P(0, 0, 0.3))) : t < S.A(2) ? W3.mix(CV81.bal(0.95, 0.36), CV81.bal(0.55, 0.2, 34), ease(S.P(1, 0.3, 0.8))) : W3.mix(CV81.bal(0.55, 0.2, 34), CV81.bal(1.0, 0.38), ease(S.P(2, 0, 0.4)));
  const P = W3.frame({ cam, v81: { bl: { L, R, tilt } } });
  let u = '';
  const B = [Q8.BL.X, Q8.BL.TY, Q8.BL.TZ + 0.05], ARM = 0.21;
  const [lx, ly] = P(B[0] - ARM * Math.cos(tilt), B[1] + 0.2 + ARM * Math.sin(tilt) + 0.1, B[2]), [rx, ry] = P(B[0] + ARM * Math.cos(tilt), B[1] + 0.2 - ARM * Math.sin(tilt) + 0.1, B[2]);
  u += labK(lx, ly - 60, 'প্রোটিয়াম', 'w', S.P(0, 0.4, 0.5), 44); u += labK(rx, ry - 60, 'ডিউটেরিয়াম', 'w', S.P(0, 0.6, 0.7), 44);
  if (t >= S.A(1)) u += labK(960, 190, 'ভারী দিক নামে', 'o', S.P(1, 0.4, 0.5), 50);
  if (t >= S.A(2)) u += caseCard(560, 760, 800, 170, BN(2), 'ভর আলাদা: সহজে শনাক্ত', '', 'b', S.P(2, 0.3, 0.45));
  u += scaleNote(1440, 30, 1) + labK(1700, 175, 'মডেল', 'w', 1, 42);
  return { gl: true, ui: u };
});
