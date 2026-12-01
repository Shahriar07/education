/* ৫ঙ: fig 9.8 (p. 78). A large clear glass sheet stands upright on the table; a lit candle 15 cm in front of it; the glass
   shows a faint image of the flame, 15 cm behind it (x -> -x). The second, unlit candle is slid behind the glass until it
   stands where the image is: the flame seems to burn on it. */
part('s05_p05', { scene: 5, label: '৫ঙ', title: "চিত্র ৯.৮: কাচ ও দুটি মোমবাতি",
  screen: "3D টেবিল, মাঝে কাঠের ঠেকনায় খাড়া বড় স্বচ্ছ কাচ (বইয়ের চিত্রের মতো সামনে থেকে একটু ওপর থেকে)। সামনে একটা মোমবাতি জ্বলে ওঠে; কাচের পেছনে তার শিখার আবছা প্রতিবিম্ব। দ্বিতীয়, না জ্বালানো মোমবাতিটা পাশ থেকে সরে কাচের পেছনে প্রতিবিম্বের নিচে বসে: মনে হয় সেটাও জ্বলছে।" }, [
  { c: "এবার চিত্র ৯.৮-এর কাজ। টেবিলের ওপর একটা বড় স্বচ্ছ কাচ খাড়া করে দাঁড় করাও।" },
  { c: "কাচের সামনে একটা মোমবাতি জ্বালাও। কাচে শিখার একটা প্রতিবিম্ব দেখা যায়, কাচের পেছনে।", d: 7.0 },
  { c: "এবার না জ্বালানো দ্বিতীয় মোমবাতিটা কাচের পেছনে এমনভাবে বসাও, যেন শিখাটা ওর মাথায় জ্বলছে।", d: 8.0 }
], function (t, S) {
  const lit = ease(S.P(1, 0.05, 0.25)), slide = ease(S.P(2, 0.25, 0.75)), bz = 0.2 * (1 - slide);
  const P = W3.frame({ cam: C9F.gl(), t, dim: 0.7, sunK: 0, bg: '#0a0c12', gl: { a: [GL.D, 0], b: [-GL.D, bz], img: lit, lit } });
  V9F.A.userData.fl.visible = V9F.A.userData.core.visible = V9F.A.userData.gl.visible = lit > 0.5; V9F.L.intensity = 0.9 * lit;
  let s = '', u = '';
  u += `<div class="abs" style="left:50px;top:150px;opacity:${S.P(0, 0, 0.2).toFixed(2)}"><span class="fig">চিত্র ৯.৮</span></div>`;
  { const [x, y] = P(GL.X, GL.TOP + GL.H + 0.02, 0.15); u += lab(x, y - 30, 'স্বচ্ছ কাচ', 'name', S.P(0, 0.3, 0.45)); }
  { const [x, y] = P(GL.X + GL.D, GL.TOP, 0); u += lab(x + 60, y + 70, 'জ্বলন্ত মোমবাতি', 'name', S.P(1, 0.1, 0.25)); }
  { const [x, y] = P(GL.X - GL.D, GL.TOP + GL.FLAME + 0.04, 0); u += lab(x - 40, y - 60, 'শিখার প্রতিবিম্ব', 'move', S.P(1, 0.6, 0.75) * (1 - S.P(2, 0.8, 0.95))); }
  { const [x, y] = P(GL.X - GL.D, GL.TOP, bz); u += lab(x - 180, y + 40, 'দ্বিতীয় মোমবাতি', 'name', S.P(2, 0.1, 0.25)); }
  return { gl: true, svg: s, ui: u };
});
