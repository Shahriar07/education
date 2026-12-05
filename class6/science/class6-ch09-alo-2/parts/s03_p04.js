/* ৩ঘ: city. In the afternoon the sun is behind your building, so your window is in the shade; it shines on the glass of
   the building across the street. Reflected by a pane 12 m up, the light comes in through your window and makes a bright
   patch on your floor. As the sun goes down from 34° to 31.5°, the patch moves from about 1.3 m to 2.7 m into the room
   (ctRay: n = +z for the glass; floor point z = (h0 - 3) / tan e, h0 = 12 - 12 tan e). */
part('s03_p04', { scene: 3, label: '৩ঘ', last: true, title: "শহর: সামনের দালানের কাচের রোদ",
  screen: "3D শহরের ফ্ল্যাটের ঘর, বিকেল; জানালার বাইরে রাস্তার ওপারে কাচের দালান, একটা কাচ রোদে ঝলমল করছে। সেখান থেকে তিনটি সমান্তরাল রশ্মি জানালা দিয়ে ঢুকে মেঝেতে উজ্জ্বল দাগ ফেলে। সূর্য নামতে থাকে, দাগটা মেঝে ধরে ঘরের ভেতরের দিকে সরে।" }, [
  { c: "শহরে বিকেলে সামনের দালানের কাচে রোদ পড়ে ঝলমল করে।" },
  { c: "সেই আলো প্রতিফলিত হয়ে জানালা দিয়ে ঢুকে তোমার ঘরের মেঝেতে উজ্জ্বল দাগ ফেলে।", d: 7.0 },
  { c: "সূর্য যত নামে, দাগটাও সরে যায়। কারণ, আলো যে কোণে পড়ে, ঠিক সে কোণেই ফেরে।", d: 8.0 }
], function (t, S) {
  const e = 34 - 2.5 * ease(S.P(2, 0.05, 0.9)), R = ctRay(e), sun = R.d.map(v => -v * 60);
  const rays9b = [];
  const inP = ease(S.P(0, 0.2, 0.75)), outP = ease(S.P(1, 0.1, 0.55));
  [-0.35, 0, 0.35].forEach(dx => { const q = ctRay(e, dx), A = q.G.map((v, i) => v - q.d[i] * 9);
    if (inP > 0) rays9b.push({ a: A, b: A.map((v, i) => v + (q.G[i] - v) * inP), r: 0.03 });
    if (inP >= 1 && outP > 0) rays9b.push({ a: q.G, b: q.G.map((v, i) => v + (q.Fp[i] - v) * outP), r: 0.03 }); });
  const inside = t >= S.A(1);
  const P = W3.frame({ cam: inside ? C9D.room() : C9D.street(), t, sun, sunK: 1, ct: { e: outP >= 1 ? e : 0 }, rays9b });
  let s = '', u = '';
  if (!inside) { const [x, y] = P(CT.X + CT.GLASS.x, CT.GLASS.y - 1.3, CT.GLASS.z); u += lab(x, y + 20, 'সামনের দালানের কাচ', 'name', S.P(0, 0.2, 0.35)); }
  else { const [x, y] = P(CT.X, CT.WIN.y1 + 0.25, 0); u += lab(x, y, 'তোমার জানালা', 'name', S.P(1, 0, 0.15)); }
  if (outP >= 1) { const [x, y] = P(...R.Fp); u += lab(x + 400, y - 20, 'তোমার ঘরে আলোর দাগ', 'move', S.P(1, 0.6, 0.75)); }
  return { gl: true, svg: s, ui: u };
});
