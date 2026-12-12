/* ৩ক: Darwin: coleoptiles in a dark box with a hole on one side and a lamp outside; they bend towards the light; auxin at the tips */
part('s03_p01', { scene: 3, label: '৩ক', first: true, title: "অক্সিন: আলোর দিকে বাঁকা",
  screen: "আবছা অন্ধকার ল্যাবের বেঞ্চে একটা কার্ডবোর্ডের বাক্স, সামনের দিক খোলা; বাঁ দেয়ালে চৌকো ছিদ্র, বাইরে টেবিল ল্যাম্প জ্বলে; হলুদ সমান্তরাল রশ্মি ছিদ্র দিয়েই ঢোকে। ভেতরে টবে সাতটি ঘাসের মতো সরু ফিকে সবুজ ভ্রূণমুকুলাবরণী। দিনের গণনা, আবরণীগুলো ধীরে ছিদ্রের দিকে বাঁকে। ক্যামেরা পাশ থেকে আগায় জুম; আগায় সবুজ অক্সিনের বিন্দু। শেষে টার্ম কার্ড অক্সিন / Auxin।" }, [
  { c: "একপাশ থেকে আলো পড়লে চারার মাথা কোন দিকে বাড়বে?", d: 6.5 },
  { c: "একটা অন্ধকার বাক্সে টবে কয়েকটা চারা। বাক্সের এক পাশে ছিদ্র, তার বাইরে বাতি।" },
  { c: "চারার মাথা ঢাকা থাকে সরু একটা আবরণে, নাম ভ্রূণমুকুলাবরণী। দেখো, কয়েক দিনে এটা আলোর দিকে বাঁকা হয়ে বাড়ছে।" },
  { c: "চার্লস ডারউইন এটা প্রথম লক্ষ করেন। আগার এই রাসায়নিক পদার্থের নাম অক্সিন।" }
], function (t, S) {
  const bend = t >= S.A(2) ? ease(S.P(2, 0.25, 0.95)) : 0, aux = t >= S.A(3) ? S.P(3, 0.25, 0.45) : 0, days = t >= S.A(2) ? Math.min(4, 1 + Math.floor(4 * S.P(2, 0.25, 0.95))) : 0;
  const far = CV85B.dbx([0.35, 1.35, 1.45], [0.05, 1.0, -0.05], 40), near = CV85B.dbx([0.4, 1.05, 0.42], [0.2, 0.93, -0.05], 34);
  const cam = t < S.A(2) ? W3.mix(CV85B.dbx([0.6, 1.5, 2.0], [0, 1.0, 0], 42), far, ease(S.P(0, 0, 1))) : W3.mix(far, near, ease(S.P(2, 0.05, 0.3)));
  const from = [Q85B.DBX - 0.53, 1.115, -0.05], to = [Q85B.DBX + 0.25, 0.93, -0.05];
  const P = W3.frame({ cam, v85b: { dbx: { bend, aux }, light: { from, to, R: 1.5 }, sunK: 1.5, skyK: 0.22 } });
  let s = '', u = '';
  /* rays: from the lamp through the hole, parallel (the lamp is the light source, the sun light points the same way) */
  const d = [to[0] - from[0], to[1] - from[1], to[2] - from[2]], n = Math.hypot(...d), u3 = d.map(x => x / n), hx = Q85B.DBX + 0.15 - 0.35;
  if (t >= S.A(1)) [-0.035, 0, 0.035].forEach(dy => { const k = (hx - from[0]) / u3[0], p0 = [from[0] + u3[0] * k, from[1] + u3[1] * k + dy, from[2] + u3[2] * k], k2 = 0.42; s += path3(P, [p0, [p0[0] + u3[0] * k2, p0[1] + u3[1] * k2, p0[2] + u3[2] * k2]], '#FFC83D', 6, '', S.P(1, 0.4, 0.6)); });
  const [lx, ly] = P(...from); if (t >= S.A(1) && t < S.A(3)) u += labK(lx, ly - 70, 'বাতি', 'y', S.P(1, 0.3, 0.45), 44);
  const c0 = V85B.coleo[0]; if (c0 && c0.tip) { const [cx, cy] = P(c0.tip.x, c0.tip.y, c0.tip.z);
    if (t >= S.A(2)) u += labK(cx + 260, cy - 120, 'ভ্রূণমুকুলাবরণী', 'g', S.P(2, 0.05, 0.2) * (1 - (t >= S.A(3) ? S.P(3, 0.2, 0.3) : 0)), 44);
    if (aux > 0) u += labK(cx + 200, cy - 120, 'অক্সিন', 'g', aux, 46); }
  if (t >= S.A(2) && t < S.A(3)) u += labK(1720, 90, 'দিন ' + BN(days), 'y', S.P(2, 0.25, 0.3), 50);
  if (t >= S.A(3)) u += termK('অক্সিন', 'Auxin', S.P(3, 0.55, 0.7), 1, 960, 830, 0.85);
  return { gl: true, svg: s, ui: u };
});
