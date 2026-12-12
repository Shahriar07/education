/* ৪গ: the opening question asked again in full with the ball back in the yard: the answer is the Earth's gravity, a pink arrow on the
   ball pointing down all the time, of one length (the force mg does not change on the way up or down). */
part('s04_p03', { scene: 4, label: '৪গ', last: true, title: "বলটাকে কে নামাল?",
  screen: "গ্রামের উঠান, পাশ থেকে: টেনিস বল আবার উপরে ওঠে, থামে, নামে (ধীরগতিতে)। বলের উপর সারাক্ষণ একই মাপের গোলাপি তীর নিচের দিকে, লেবেল 'পৃথিবীর অভিকর্ষ'। প্রশ্ন-কার্ড আগে: উপরে ছোড়া বলটাকে কে নিচে টেনে নামাল?" }, [
  { c: "এবার শুরুর প্রশ্নে ফিরি। উঠানে উপরে ছোড়া বলটাকে কে নিচে টেনে নামাল?", d: 6 },
  { c: "উত্তর: পৃথিবীর অভিকর্ষ। বল যখন উপরে উঠছে, তখনও পৃথিবী তাকে নিচে টানছে।" },
  { c: "তাই বল ধীর হয়, থামে, তারপর নিচে নামে। টানটা সবসময় নিচের দিকে।" }
], function (t, S) {
  const X = TOSS87.x, Z = TOSS87.z, T = TOSS87.T;
  const tp = t < S.A(1) ? -1 : T * ((t - S.A(1)) / (S.dur - S.A(1) - 0.3));
  const cs = { pos: [X + 7.5, 3.6, Z + 1.5], look: [X - 1.0, 3.5, Z - 0.3], fov: 58, level: true, near: 0.05 };
  const P = W3.frame({ cam: cs, v87: { toss: Math.min(tp, T) } });
  let s = '', u = '';
  const by = tp < 0 ? TOSS87.y0 : TOSS87.y(Math.min(tp, T)) + 0.034, [bx, byy] = P(X, by, Z);
  if (t < S.A(1)) u += card(`<div style="font-size:56px">উঠানে উপরে ছোড়া বলটাকে<br>কে নিচে টেনে নামাল?</div>`, S.P(0, 0, 0.1), 1, 170, 1200, 56);
  else { const o = S.P(1, 0.2, 0.35); const byc = Math.min(byy, 720); s += `<circle cx="${F(bx)}" cy="${F(byy)}" r="34" fill="none" stroke="${Y}" stroke-width="6"/>` + farrow(bx + 60, byc - 40, bx + 60, byc + 120, o);
    u += labK(bx + 300, byc + 40, 'পৃথিবীর অভিকর্ষ', 'p', o, 46); }
  return { gl: true, svg: s, ui: u };
});
