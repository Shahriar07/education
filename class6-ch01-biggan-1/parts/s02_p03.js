/* ২গ: knowledge from observation: the shadow of a stick at 8, 12 and 16 h */
part('s02_p03', { scene: 2, label: '২গ', title: "পর্যবেক্ষণ: লাঠির ছায়া",
  screen: "উঠোনে ১ মিটার খাড়া লাঠি; সকাল ৮টা থেকে বিকেল ৪টা, সূর্য সরে, ছায়া ঘোরে: সকালে লম্বা (পশ্চিমে), দুপুরে ছোট (উত্তরে), বিকেলে লম্বা (পূর্বে)। তিনটি দাগ থেকে যায়। সবুজ টিক, টার্ম কার্ড পর্যবেক্ষণ।" }, [
  { c: "এবার উঠোনে একটা লাঠি খাড়া করে পুঁতে দাও। সকালে এর ছায়া লম্বা।" },
  { c: "দুপুরে ছায়া ছোট হয়ে যায়। বিকেলে আবার লম্বা হয়, তবে উল্টো দিকে।" },
  { c: "এটা তুমি নিজের চোখে দেখতে পারো, যেকোনো দিন আবার দেখে মিলিয়ে নিতে পারো। একে বলে পর্যবেক্ষণ।", d: 7.5 }
], function (t, S) {
  /* solar hour: 8 at the start, 12 in the middle of sentence 2, 16 at its end (sunAt: Dhaka, equinox) */
  const h = t < S.A(1) ? 8 + 1.0 * ease(S.P(0, 0.6, 1)) : t < S.A(2) ? 9 + 7 * S.P(1, 0, 0.9) : 16;
  const sn = sunAt(h);
  const cam = { pos: [ST1.X + 0.2, 2.3, ST1.Z + 4.0], look: [ST1.X + 0.2, 0.15, ST1.Z - 0.4], fov: 42 };
  const P = W3.frame({ cam, stick: true, sun: sn.sun });
  let s = '', u = '';
  const marks = [[8, 'সকাল', S.P(0, 0.5, 0.65)], [12, 'দুপুর', t >= S.A(1) ? cl((h - 12) * 3 + 1) : 0], [16, 'বিকেল', t >= S.A(1) ? cl((h - 16) * 3 + 1) : 0]];
  marks.forEach(([hh, w, o]) => { if (o <= 0) return; const m = sunAt(hh), [x, y] = P(...m.tip);
    s += path3(P, [[ST1.X, 0.005, ST1.Z], m.tip], Y, 3, '2 18', o * 0.45) + dot3(P, [m.tip[0], 0.005, m.tip[2]], Y, 13, o);   /* faint: the real shadow lies on this line */
    u += lab(x, y + (hh === 12 ? -60 : 55), w, 'move', o); });
  const [bx, by] = P(ST1.X, ST1.H, ST1.Z); u += lab(bx, by - 50, 'লাঠি', 'name', S.P(0, 0.15, 0.3));
  if (t >= S.A(2)) { s += tick(1720, 260, 46, S.P(2, 0.1, 0.25)); u += termCard('পর্যবেক্ষণ', 'Observation', S.P(2, 0.62, 0.78), 1, 1380, 330, 0.8); }
  return { gl: true, svg: s, ui: u };
});
