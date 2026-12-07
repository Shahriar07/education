/* ৮খ: then carbon's three isotopes: 6 chickpeas with 6, 7, 8 peas; 6 lentils on each circle. Which is heaviest? why? */
function carbGrains(k, n, sh0) { const cx = HPOS[k], cz = 0.0075, g = [], pk = pack2(6 + n), kinds = nucKinds(6, n);
  pk.forEach((p, i) => g.push([kinds[i] === 'p' ? 'ch' : 'mo', cx + p[0] * 0.0092, cz + p[1] * 0.0092]));
  for (let j = 0; j < 6; j++) { const a = j * Math.PI / 3 - Math.PI / 2; g.push(['ma', cx + 0.045 * Math.cos(a), cz + 0.045 * Math.sin(a)]); }
  return g; }
part('s08_p02', { scene: 8, label: '৮খ', last: true, title: "নিজে করো: কার্বনের তিনটি আইসোটোপ",
  screen: "নতুন কাগজে তিনটি বড় বৃত্ত, উপর থেকে। প্রতিটির মাঝে ৬টি ছোলা আর ৬, ৭, ৮টি মটর জড়ো হয়, বৃত্তের ওপর ৬টি মসুর। ক্যামেরা প্রথমটিতে জুম করে, তারপর বাঁ থেকে ডানে প্যান করে তিনটি দেখায়। প্রশ্ন-কার্ড: কোনটা সবচেয়ে ভারী? কেন? উত্তরটা কমেন্টে লিখে জানাও।" }, [
  { c: "এবার একই ভাবে কার্বনের তিনটি আইসোটোপ বানাও। ছয়টা ছোলার সঙ্গে ছয়, সাত আর আটটা মটর, বৃত্তে ছয়টা মসুর।" },
  { c: "কোনটা সবচেয়ে ভারী? কেন? উত্তরটা কমেন্টে লিখে জানাও।", d: 6.0 }
], function (t, S) {
  const pan = ease(S.P(0, 0.2, 0.85));
  const cam = t < S.A(1) ? CV81.dtTop(0.2, HPOS[0] + (HPOS[2] - HPOS[0]) * pan, 0.0, 40) : W3.mix(CV81.dtTop(0.2, HPOS[2], 0, 40), CV81.dtTop(0.36, 0, 0, 40), ease(S.P(1, 0, 0.4)));
  const grains = []; let i = 0;
  [0, 1, 2].forEach(k => carbGrains(k, 6 + k).forEach(g => { grains.push([...g, S.P(0, 0.02 + k * 0.25 + (i % 20) * 0.008, 0.08 + k * 0.25 + (i % 20) * 0.008)]); i++; }));
  const P = W3.frame({ cam, v81: { dt: { paper: 'C', grains } } });
  let u = '';
  const R = Q8.DT;
  [6, 7, 8].forEach((n, k) => { const [a, b] = P(R.X + HPOS[k], R.TY, R.TZ + 0.04 + 0.068); if (a > 120 && a < 1800) u += labK(a, Math.min(b + 10, 900), `মটর ${BN(n)}টি`, 'b', S.P(0, 0.1 + k * 0.25, 0.2 + k * 0.25), 44); });
  if (t >= S.A(1)) u += qcard2('কোনটা সবচেয়ে ভারী? কেন?<br><span style="color:#145C54">উত্তরটা কমেন্টে লিখে জানাও</span>', S.P(1, 0.4, 0.55), 1, 110, 1200, 56);
  return { gl: true, ui: u };
});
