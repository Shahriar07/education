/* ৩ক: a question, then ওজন: the ball thrown up in the village yard comes back; the Earth pulls it towards its centre (pink arrow of
   one length); the definition, the term card, the unit newton. */
part('s03_p01', { scene: 3, label: '৩ক', first: true, title: "ওজন কী",
  screen: "প্রশ্ন-কার্ড: উপরে ছোড়া বল ফিরে আসে কেন? গ্রামের উঠান, পাশ থেকে: বল উঠে নামে, বলের উপর নিচের দিকে গোলাপি তীর 'পৃথিবীর টান'। টার্ম কার্ড: ওজন / Weight; শেষে লেবেল 'একক: নিউটন (N)'।" }, [
  { c: "উপরে ছোড়া বল আবার নিচে ফিরে আসে কেন?", d: 5 },
  { c: "পৃথিবী বলটাকে নিজের কেন্দ্রের দিকে টানে।" },
  { c: "পৃথিবী কোনো বস্তুকে যে বলে নিজের কেন্দ্রের দিকে টানে, সেই বলকে বলে বস্তুর ওজন।" },
  { c: "ওজন একটা বল। তাই এর একক নিউটন।" }
], function (t, S) {
  const X = TOSS87.x, Z = TOSS87.z, T = TOSS87.T;
  const tp = t < S.A(1) ? -1 : T * Math.min(1, (t - S.A(1)) / (S.A(2) - S.A(1) + 2));
  const cs = { pos: [X + 7.5, 3.6, Z + 1.5], look: [X - 1.0, 3.5, Z - 0.3], fov: 58, level: true, near: 0.05 };
  const P = W3.frame({ cam: cs, v87: { toss: tp } });
  let s = '', u = '';
  const by = tp < 0 ? TOSS87.y0 : TOSS87.y(Math.min(tp, T)) + 0.034, [bx, byy] = P(X, by, Z), byc = Math.min(byy, 720);
  s += `<circle cx="${F(bx)}" cy="${F(byy)}" r="34" fill="none" stroke="#E9B12E" stroke-width="6"/>`; u += labK(bx + 110, byy, 'বল', 'y', 1, 42);
  if (t < S.A(1)) u += card(`<div style="font-size:58px">উপরে ছোড়া বল আবার নিচে ফিরে আসে কেন?</div>`, S.P(0, 0, 0.1), 1, 170, 1300, 58);
  else { const o = S.P(1, 0.1, 0.25); s += farrow(bx + 60, byc - 40, bx + 60, byc + 120, o, 'W'); u += labK(bx + 300, byc + 40, 'পৃথিবীর টান', 'p', o, 46); }
  if (t >= S.A(2)) u += termK('ওজন', 'Weight', S.P(2, 0.45, 0.6), 1, 640, 330);
  if (t >= S.A(3)) u += labK(640, 520, `একক: ${cqG('নিউটন (N)', 'W')}`, 'w', S.P(3, 0.2, 0.35), 50);
  return { gl: true, svg: s, ui: u };
});
