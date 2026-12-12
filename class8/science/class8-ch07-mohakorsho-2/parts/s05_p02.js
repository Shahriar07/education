/* ৫খ: the lift moves up and then down at constant speed (1 m/s): the camera rides inside, the floors slide past behind the glass;
   the pointer stays at 9.8 N. */
part('s05_p02', { scene: 5, label: '৫খ', title: "সমবেগে চলা লিফট",
  screen: "লিফটের ভেতর থেকে: লিফট উপরে উঠছে, কাচের বাইরে তলার মেঝে নিচে নামে; লেবেল 'সমবেগে উপরে'। কাঁটা ৯.৮-এই। তারপর নিচে নামে, 'সমবেগে নিচে', কাঁটা তবু ৯.৮। শেষে সবুজ টিক 'স্থির = সমবেগ'।" }, [
  { c: "লিফট এবার একই বেগে উপরে উঠছে। কাঁটা কোথায়?", d: 3 },
  { c: "কাঁটা এখনো ৯.৮ নিউটন।" },
  { c: "একই বেগে নিচে নামলেও কাঁটা ৯.৮।" },
  { c: "সমবেগে চললে লিফট আর দাঁড়িয়ে থাকা লিফট একই রকম। অনুভূত ওজন প্রকৃত ওজনের সমান।" }
], function (t, S) {
  const up = Math.min(t, S.A(2)), dn = Math.max(0, Math.min(t, S.A(3)) - S.A(2));
  const y = Math.max(0, Math.min(9, 0.6 * up - 0.6 * dn));
  const cam = CV87.lift([-0.55, y + 2.05, -0.75], [0, y + 2.0, -1.2], 46);
  W3.frame({ cam, v87: { lift: { y, read: 9.8 } } });
  let u = '';
  u += labK(1500, 220, t < S.A(2) ? 'সমবেগে উপরে ↑' : 'সমবেগে নিচে ↓', 'b', 1, 48);
  if (t >= S.A(1)) u += labK(1500, 330, 'কাঁটা: ৯.৮ N', 'p', S.P(1, 0.1, 0.25), 48);
  let s = '';
  if (t >= S.A(3)) { u += labK(480, 860, 'দাঁড়িয়ে থাকা = সমবেগে চলা', 'g', S.P(3, 0.1, 0.25), 46); s += tickBig(820, 760, S.P(3, 0.3, 0.45)); }
  return { gl: true, svg: s, ui: u };
});
