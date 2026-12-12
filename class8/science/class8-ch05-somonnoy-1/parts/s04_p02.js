/* ৪খ: the wrong belief (plants grow straight up whatever the light) plays out and fails; then the true bend to the window */
part('s04_p02', { scene: 4, label: '৪খ', last: true, title: "ভুল ধারণা: সোজা উপরে",
  screen: "জানালার পাশের মানিপ্ল্যান্ট আবার, পাশ থেকে। প্রথমে ভুল ছবি: ডগাগুলো সোজা উপরে, জানালার আলো যেদিকেই থাকুক; লাল ক্রস। তারপর একই টব: দিনে দিনে ডগা জানালার দিকে বাঁকে, সবুজ টিক। ক্যামেরা পাশ থেকে উপরে উঠে বাঁকটা দেখায়।" }, [
  { c: "অনেকে ভাবে, আলো যেদিকেই থাকুক, গাছ সোজা উপরের দিকেই বাড়ে।" },
  { c: "তাহলে জানালার পাশের মানিপ্ল্যান্টের ডগাও সোজা উপরে উঠত।" },
  { c: "আসলে ঘটনা ঠিক উল্টো। দিনে দিনে ডগা বাঁকে আলোর দিকে, জানালার দিকে।" }
], function (t, S) {
  const wrong = t < S.A(2), up = wrong ? ease(S.P(1, 0, 0.5)) : 0, k = wrong ? 0 : ease(S.P(2, 0.15, 0.8));
  const side = CV85.rmSide(), top = { pos: [side.pos[0] - 0.2, side.pos[1] + 0.55, side.pos[2] - 0.35], look: side.look, fov: 44, level: true };
  const cam = wrong ? side : W3.mix(side, top, ease(S.P(2, 0.1, 0.7)));
  const P = W3.frame({ cam, sun: Q85.SUN_RM, v85: { rm: true, plant: wrong ? { turn: Math.PI, old: 0.3 * (1 - up), up } : { turn: Math.PI, bend: k, old: 1, grow: k } } });
  let s = '', u = '';
  CV85.rays().forEach(r => { s += path3(P, r, '#FFC83D', 7, '', 0.85); });
  const T = CV85.tips(), [tx, ty] = P(...T.p);
  if (wrong) { u += labK(1400, 240, 'ভুল ধারণা', 'r', S.P(0, 0.1, 0.25), 48); s += crossBig(tx + 160, ty - 60, S.P(1, 0.55, 0.75), S.P(1, 0.55, 0.6)); }
  else { u += labK(1400, 240, 'আসলে', 'g', S.P(2, 0, 0.12), 48); s += tickBig(tx - 140, ty - 80, S.P(2, 0.82, 0.95), S.P(2, 0.82, 0.85)); }
  return { gl: true, svg: s, ui: u };
});
