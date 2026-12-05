/* ৩ঙ: village and city: the stack of bricks in the yard; the 1000 litre tank on a city roof */
part('s03_p05', { scene: 3, label: '৩ঙ', last: true, title: "গ্রামে ইটের স্তূপ, শহরে পানির ট্যাংক",
  screen: "গ্রামের উঠোনে ইটের স্তূপ, ক্যামেরা বাঁ থেকে ডানে স্তূপ ধরে চলে; লেবেল প্রতিটা ইট ১৯৩২ ঘন সেমি। তারপর শহরের ফ্ল্যাটের ছাদ, ক্যামেরা নিচ থেকে উঠে কালো পানির ট্যাংক, গায়ে ১০০০ লিটার।" }, [
  { c: "গ্রামে ঘর বানাতে ইট লাগে। একটা ইটের আয়তন জানলে বোঝা যায়, পুরো স্তূপটা কতটা জায়গা নেবে।" },
  { c: "শহরের ফ্ল্যাটের ছাদে পানির ট্যাংক। গায়ে লেখা এক হাজার লিটার, মানে এতে এক হাজার লিটার পানি ধরে।" }
], function (t, S) {
  let P, u = '';
  if (t < S.A(1)) {
    const k = ease(S.P(0, 0, 1)), cx = YARD.BX - 0.5 + 1.0 * k;
    P = W3.frame({ cam: { pos: [cx + 0.2, 0.9, YARD.BZ + 1.6], look: [cx, 0.2, YARD.BZ], fov: 40 }, v3: { yard: true } });
    const [x, y] = P(YARD.BX, 0.4, YARD.BZ); u += labQ(x, y - 120, 'প্রতিটা ইট ১৯৩২ ঘন সেমি', Q3.vol, S.P(0, 0.4, 0.55), 50);
  } else {
    const k = ease(S.P(1, 0, 0.6)), r = CV3.roof(), low = { pos: [K7.X + 2.2, 0.5, 3.2], look: [K7.X, 1.5, -1.5], fov: 46 };
    P = W3.frame({ cam: W3.mix(low, r, k), v3: { roof: true } });
    const [x, y] = P(K7.X, 1.45, -1.5); u += labQ(x, y - 70, '১০০০ লিটার পানি ধরে', Q3.vol, S.P(1, 0.6, 0.75), 50);
  }
  return { gl: true, svg: '', ui: u };
});
