/* ১ক: the opening puzzle. Water poured from a কলসি into a steel glass (village); a glass of water in a city flat; then a drop of
   that water is made bigger and bigger until water molecules show. */
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "কলসির পানি থেকে পানির অণু",
  screen: "গ্রামের ঘর, দুপুরের আলো। টেবিলে মাটির কলসি নিজেই কাত হয়, লিপের নিচের কিনারা থেকে পানির স্রোত বাঁকা পথে স্টিলের গ্লাসে পড়ে, গ্লাস ভরে। শহরের ফ্ল্যাটের টেবিলে এক গ্লাস পানি। ক্যামেরা গ্রামের গ্লাসের পানিতে নামে; গোল লেন্সে এক ফোঁটা পানি বড় হতে হতে অসংখ্য পানির অণু (H–O–H), লেবেল: পানির অণু।" }, [
  { c: "ধরো, গরমের দুপুরে তুমি কলসি থেকে এক গ্লাস ঠান্ডা পানি ঢাললে।" },
  { c: "শহরের ফ্ল্যাটে হয়তো টেবিলেই রাখা আছে এক গ্লাস পানি।" },
  { c: "এবার কল্পনায় এক ফোঁটা পানিকে বড় করতে থাকো। দেখবে অসংখ্য পানির অণু।" },
], function (t, S) {
  /* the কলসি: tips to POUR_A in 0.15..0.4 of sentence 1, pours, fills the glass, tips back at its end */
  const up = ease(S.P(0, 0.12, 0.38)), back_ = ease(S.P(0, 0.86, 1)), tip = POUR_A * up * (1 - back_);
  const fill = ease(S.P(0, 0.38, 0.86)), stream = tip > 1.12 && S.P(0) < 0.9;
  let cam, v81;
  if (t < S.A(1)) { cam = W3.mix(CV81.vWide(), CV81.vSide(1.35, 0.45, 0.0, 34), ease(S.P(0, 0, 0.3))); v81 = { vr: { tip, fill, stream } }; }
  else if (t < S.A(2)) { cam = W3.mix(CV81.fGlass(1.1, 0.5, 0.15), CV81.fGlass(0.7, 0.28, -0.1), ease(S.P(1, 0, 0.8))); v81 = { flat: true }; }
  else { cam = W3.mix(CV81.vGlassSide(0.32, 0.16), CV81.vGlass(0.16), ease(S.P(2, 0, 0.3))); v81 = { vr: { tip: 0, fill: 1, stream: false } }; }
  const P = W3.frame({ cam, v71: t >= S.A(1) && t < S.A(2) ? { flat: true } : {}, v81 });
  let s = '', u = '';
  if (t < S.A(1)) { const [gx, gy] = P(Q8.VR.X + glassX(), Q8.VR.TY + 0.14, Q8.VR.TZ), [kx, ky] = P(Q8.VR.X + KOL.X - 0.05, Q8.VR.TY + 0.36, Q8.VR.TZ);
    u += labK(kx, ky, 'মাটির কলসি', 'o', S.P(0, 0.05, 0.15) * (1 - S.P(0, 0.9, 1)), 44); u += labK(gx + 30, gy - 60, 'স্টিলের গ্লাস', 'b', S.P(0, 0.4, 0.5) * (1 - S.P(0, 0.9, 1)), 44); }
  if (t >= S.A(1) && t < S.A(2)) { const [cx, cy] = P(M3.X - 0.22, M3.TY + 0.16, M3.TZ + 0.08); u += labK(cx, cy - 40, 'শহরের ফ্ল্যাট', 'b', S.P(1, 0.15, 0.3), 44); }
  /* the lens over the glass: the drop, then the molecules, then one molecule, then the oxygen atom */
  if (t >= S.A(2)) {
    const L = ease(S.P(2, 0.2, 0.42)), z = 1.3 * ease(S.P(2, 0.35, 0.95));
    s += `<rect width="1920" height="1080" fill="${CREAM}" opacity="${(0.92 * L).toFixed(2)}"/>`;
    s += lens(960, 520, 120 + 330 * L, waterZoom(960, 520, 450, z, t), L, 'l11');
    if (z > 1.0) u += labK(1500, 300, 'পানির অণু', 'b', cl((z - 1) * 3), 46);
  }
  return { gl: true, svg: s, ui: u };
});
