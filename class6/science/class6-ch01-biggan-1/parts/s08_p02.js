/* ৮খ: the result (time bars, no numbers), then the comment question */
part('s08_p02', { scene: 8, label: '৮খ', last: true, title: "বরফের ফল",
  screen: "দ্রুত করে দেখানো: খোলা বরফ ছোট হয়ে গলে যায়, প্লেটে পানি জমে; তার সময়-দণ্ড থামে। মোড়ানোটার দণ্ড অনেক লম্বা হয়; গামছা খুললে বরফ তখনও আছে। শেষে কার্ড: তোমার দুটো সময় আর কেন, কমেন্টে।" }, [
  { c: "খোলা বরফটা আগে গলে গেল। মোড়ানোটা গলল অনেক পরে।" },
  { c: "কেন এমন হলো? তোমার দুটো সময় আর উত্তরটা কমেন্টে লিখে জানাও।" }
], function (t, S) {
  /* k = time in units of the open cube's melting time; the wrapped cube is drawn needing 3 units (no number is said) */
  const k = 1.6 * S.P(0, 0.05, 0.75), KW = 3, so = 0.035 * Math.cbrt(cl(1 - k)), sw = 0.035 * Math.cbrt(cl(1 - k / KW));
  const unwrap = ease(S.P(0, 0.78, 0.95));
  const P = W3.frame({ cam: C1.tableLow(0.12), k1: { ice: [{ x: -0.1, z: 0, s: so, puddle: 0.03 + 0.04 * cl(k) }, { x: 0.12, z: 0, s: sw, wrap: 1 - unwrap, unwrapped: true, puddle: 0.02 * cl(k / KW) }] } });
  let u = speedNote('দ্রুত করে দেখানো', t < S.A(1) ? 1 : 0);
  const X0 = 360, PX = 280;
  u += `<div class="abs" style="left:60px;top:200px;width:1320px;height:230px;background:rgba(15,27,61,.88);border:3px solid #33488c;border-radius:30px"></div>`;
  u += `<div class="abs" style="left:90px;top:232px;color:#fff;font-size:44px;font-weight:700">খোলা</div><div class="abs" style="left:90px;top:332px;color:#fff;font-size:44px;font-weight:700">মোড়ানো</div>`;
  u += `<div class="abs" style="left:${X0}px;top:240px;width:${F(Math.min(k, 1) * PX)}px;height:52px;border-radius:12px;background:${Q1.time}"></div><div class="abs" style="left:${X0}px;top:340px;width:${F(Math.min(k, KW) * PX)}px;height:52px;border-radius:12px;background:${Q1.time}"></div>`;
  if (t >= S.A(1)) u += card('কেন এমন হলো? তোমার দুটো সময় আর উত্তর কমেন্টে জানাও', S.P(1, 0.05, 0.2), 1, 470, 1300, 52);
  return { gl: true, ui: u };
});
