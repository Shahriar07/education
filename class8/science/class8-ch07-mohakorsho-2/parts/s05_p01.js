/* ৫ক: চিত্র ৭.২ in motion: a glass lift in a mall (no people in it); a spring balance under its ceiling holds a 1 kg weight. At rest
   the pointer shows 9.8 N, the floor's push equals the weight. Felt weight and true weight W = mg are not always the same. */
part('s05_p01', { scene: 5, label: '৫ক', first: true, title: "লিফটে নিক্তি",
  screen: "শপিং মলের ষড়ভুজ কাচের লিফট, ভেতরে কেউ নেই; ক্যামেরা বাইরে থেকে এগিয়ে লিফটের ভেতরে নিক্তিতে যায়। ছাদের হুকে নিউটনে দাগ কাটা স্প্রিং নিক্তি, ১ কেজির বাটখারা; কাঁটা ৯.৮। বাটখারার উপর গোলাপি তীর: নিচে 'ওজন W = ৯.৮ N', উপরে 'নিক্তির টান ৯.৮ N', সমান। শেষে দুই লেবেল: 'প্রকৃত ওজন = mg', 'অনুভূত ওজন = নিক্তির পাঠ'।" }, [
  { c: "এবার একটা শপিং মলের কাচের লিফট দেখো। এর ছাদে একটা স্প্রিং নিক্তি, তাতে এক কেজির বাটখারা ঝুলছে।" },
  { c: "লিফট দাঁড়িয়ে আছে। নিক্তির কাঁটা দেখাচ্ছে ৯.৮ নিউটন।" },
  { c: "নিক্তি উপরে যতটা টানে, পৃথিবী নিচে ততটাই টানে।" },
  { c: "বস্তুর প্রকৃত ওজন mg। আর নিক্তি যা দেখায়, সেটা অনুভূত ওজন। এ দুটো সবসময় এক নয়।" }
], function (t, S) {
  const k = ease(S.P(0, 0.3, 1));
  const cam = W3.mix(CV87.lift([4.0, 2.6, 6.0], [0, 1.6, -1.2], 46), CV87.lift([-0.55, 2.05, -0.75], [0, 2.0, -1.2], 46), k);
  const P = W3.frame({ cam, v87: { lift: { y: 0, read: 9.8 * ease(S.P(0, 0.85, 1)) } } });
  let s = '', u = '';
  if (t >= S.A(1)) u += labK(1500, 300, 'কাঁটা: ৯.৮ N', 'p', S.P(1, 0.3, 0.45), 48);
  if (t >= S.A(2)) { const w = new THREE.Vector3(); V87.liftW.getWorldPosition(w); const [x, y] = P(w.x, w.y, w.z), o = S.P(2, 0.05, 0.2), L = 9.8 * 16;
    s += farrow(x + 120, y, x + 120, y + L, o, 'W') + farrow(x + 120, y - 10, x + 120, y - 10 - L, o, 'W');
    u += labK(x + 330, y + L * 0.6, 'ওজন ৯.৮ N', 'p', o, 42) + labK(x + 330, y - L * 0.6, 'নিক্তির টান ৯.৮ N', 'p', o, 42); }
  if (t >= S.A(3)) { u += labK(480, 760, `প্রকৃত ওজন = ${cqG('m', 'm')}${cqG('g', 'g')}`, 'w', S.P(3, 0.05, 0.2), 46) + labK(480, 860, 'অনুভূত ওজন = নিক্তির পাঠ', 'p', S.P(3, 0.4, 0.55), 46); }
  return { gl: true, svg: s, ui: u };
});
