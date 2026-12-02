/* ৬গ: case 2: one rope, two measures: 16 হাত and 17 হাত (book p. 4) */
part('s06_p03', { scene: 6, label: '৬গ', title: "ঘটনা ২: রশি হাতে মাপা",
  screen: "স্কুলের বারান্দার মেঝেতে প্রায় ২০ ফুট রশি। তোমার হাত (কনুই থেকে আঙুলের ডগা) রশির ওপর পরপর বসে; প্রতিটি হাতের শেষে গোলাপি দাগ, গোনা চলে: ১৬ হাত। তারপর বন্ধুর হাত, রশির ওপাশে দাগ: ১৭ হাত। প্রশ্ন: কার মাপ ঠিক?" }, [
  { c: "স্কুলের বারান্দায় একটা রশি, প্রায় বিশ ফুট লম্বা। তুমি নিজের হাত দিয়ে মাপলে।" },
  { c: "কনুই থেকে আঙুলের ডগা পর্যন্ত এক হাত। গুনে দেখা গেল, ষোলো হাত।" },
  { c: "তোমার বন্ধু মাপল নিজের হাতে। তার হলো সতেরো হাত!" },
  { c: "একই রশি। কার মাপ ঠিক?", d: 5.0 }
], function (t, S) {
  const ny = t < S.A(1) ? Math.floor(4 * S.P(0, 0.5, 1)) : t < S.A(2) ? 4 + Math.floor(12.999 * S.P(1, 0, 0.75)) : 16;
  const nf = t < S.A(2) ? 0 : Math.min(17, Math.floor(17.999 * S.P(2, 0.05, 0.75)));
  const near = t < S.A(1);
  const hands = t < S.A(2) ? [ropeHand(Math.max(ny, 1) * HAT.you)] : nf > 0 && nf < 17 ? [ropeHand(nf * HAT.fr)] : [];
  const P = W3.frame({ cam: near ? C1.ropeNear(0.8) : C1.rope(), ver: {}, hands });
  let s = ropeMarks(P, HAT.you, ny, 1) + ropeMarks(P, HAT.fr, nf, -1), u = badgeCase(2, 1);
  if (!near) {
    u += readout(80, 170, 'তোমার হাতে', BN(ny) + ' হাত', 1);
    if (t >= S.A(2)) u += readout(80, 290, 'বন্ধুর হাতে', BN(nf) + ' হাত', S.P(2, 0, 0.15));
  } else { const [ex, ey] = P(K2.X + K2.R0 + HAT.you * Math.max(ny, 1) - 0.4, 0.05, K2.RZ + 0.05), [fx, fy] = P(K2.X + K2.R0 + HAT.you * Math.max(ny, 1), 0.02, K2.RZ);
    u += lab(ex, ey + 90, 'কনুই', 'name', S.P(0, 0.6, 0.7)) + lab(fx + 40, fy - 70, 'আঙুলের ডগা', 'name', S.P(0, 0.7, 0.8)); }
  if (t >= S.A(3)) u += card('একই রশি। কার মাপ ঠিক?', S.P(3, 0.05, 0.2), 1, 420, 1000, 60);
  return { gl: true, svg: s, ui: u };
});
