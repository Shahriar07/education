/* ৫ঘ: if the cable broke, the car would fall freely with g: the balance and the weight fall together, the pointer goes to 0, the
   weight floats at the hook. A real lift has a safety brake. */
part('s05_p04', { scene: 5, label: '৫ঘ', title: "মুক্তভাবে পড়ন্ত লিফট",
  screen: "বাইরে থেকে: লিফটের ক্যাবল সরে যায় (ছবিতে ক্যাবল নেই)। ভেতর থেকে: লিফট g ত্বরণে নামে, বাইরের মেঝে দ্রুত উপরে সরে; কাঁটা ০-তে, বাটখারা হুকের কাছে ভাসে। লেবেল 'কাঁটা: ০ N', 'ওজনহীন অনুভব'। শেষে হলুদ নোট 'আসল লিফটে নিরাপত্তা ব্রেক থাকে'।" }, [
  { c: "ধরো, লিফটের তার ছিঁড়ে গেল। লিফট মুক্তভাবে পড়ছে, g ত্বরণে।" },
  { c: "নিক্তি আর বাটখারা একসাথে পড়ছে। তাই কাঁটা নেমে যায় শূন্যে।" },
  { c: "বাটখারাটা যেন ভাসছে। একে বলে ওজনহীন অনুভব করা।" },
  { c: "ভয় নেই, আসল লিফটে নিরাপত্তা ব্রেক থাকে। এটা শুধু ভেবে দেখার জন্য।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(1)) { const cut = S.P(0, 0.5, 0.6) > 0, ft = Math.max(0, t - S.A(0) - (S.A(1) - S.A(0)) * 0.6);
    const y = Math.max(0.3, 9 - 0.5 * 9.8 * ft * ft * 0.25);
    W3.frame({ cam: CV87.lift([5.0, 9.6, 8.0], [0, 9.8, -1.2], 50), v87: { lift: { y, read: cut ? 0 : 9.8, cut } } });
    u += labK(1500, 220, cut ? 'তার নেই: মুক্ত পতন' : 'লিফট উপরের তলায়', 'r', 1, 46); return { gl: true, svg: s, ui: u }; }
  const ft = t - S.A(1), y = Math.max(0.4, 9 - 0.5 * 9.8 * Math.pow(ft * 0.12, 2) * 30);
  const fl = 0.06 * Math.sin(ft * 1.3);
  const P = W3.frame({ cam: CV87.lift([-0.55, y + 2.05, -0.75], [0, y + 2.0, -1.2], 46), v87: { lift: { y, read: 0, float: fl, cut: true } } });
  const w = new THREE.Vector3(); V87.liftW.getWorldPosition(w); const [x, yy] = P(w.x, w.y, w.z);
  s += `<circle cx="${F(x)}" cy="${F(yy)}" r="90" fill="none" stroke="#E9B12E" stroke-width="6"/>`;
  u += labK(1500, 220, 'কাঁটা: ০ N', 'p', S.P(1, 0.4, 0.55), 48);
  if (t >= S.A(2)) u += labK(x + 340, yy, 'ওজনহীন অনুভব', 'v', S.P(2, 0.3, 0.45), 46);
  if (t >= S.A(3)) u += labK(960, 900, 'আসল লিফটে নিরাপত্তা ব্রেক থাকে', 'y', S.P(3, 0.05, 0.2), 46);
  return { gl: true, svg: s, ui: u };
});
