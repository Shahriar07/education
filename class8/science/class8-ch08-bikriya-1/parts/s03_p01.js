/* ৩ক: যোজনী. A question; H and Cl each with one pink hand; they come together, the hands become the bond; term card. Orbit. */
part('s03_p01', { scene: 3, label: '৩ক', first: true, title: "যোজনী: পরমাণুর হাত",
  screen: "প্রশ্ন-কার্ড: H আর Cl জুড়লে কয়টা করে লাগবে? স্টুডিওতে সাদা H আর সবুজ Cl, প্রত্যেকের গায়ে একটি গোলাপি 'হাত'; লেবেল 'হাত ১টি'। দুটি এগিয়ে এসে হাতে হাত ধরে, গোলাপি কাঠি হয়ে HCl; ক্যামেরা ধীরে চারপাশে ঘোরে। টার্ম কার্ড: যোজনী / Valency; নিচে H: ১, Cl: ১।" }, [
  { c: "H আর Cl জুড়ে একটি অণু হবে। কোনটার কয়টা লাগবে?", d: 7 },
  { c: "ধরো, প্রতিটি পরমাণুর কয়েকটা হাত আছে। H-এর হাত একটি, Cl-এরও একটি।" },
  { c: "একটির হাত আরেকটির হাত ধরল, তৈরি হলো HCl।" },
  { c: "পরমাণুর এই হাতের সংখ্যাকে বলে যোজনী। H-এর যোজনী ১, Cl-এর যোজনী ১।" }
], function (t, S) {
  let s = '', u = '';
  const k = S.P(2, 0.05, 0.6), ang = 0.6 * Math.sin(pr(t, S.A(1), S.A(3) + 4) * Math.PI) ;
  const M = molBuild([molJoin('HCl', [0, 1.25, 0], k, 0.42, { s: 1.6 })]);
  const P = W3.frame({ cam: stuCam(1.7, 1.2, 0, ang, 40), v88: { mol: { atoms: M.atoms, bonds: M.bonds, hands: t >= S.A(1) ? M.hands : [] } } });
  s += molTags(P, M.tags);
  if (t < S.A(1)) u += card(`<div style="font-size:58px">H আর Cl জুড়লে কোনটার কয়টা লাগবে?</div>`, S.P(0, 0.3, 0.45), 1, 760, 1300, 58);
  if (t >= S.A(1) && t < S.A(2) + 1) M.tags.forEach((g, i) => { const [x, y] = P(...g.w); u += labK(x, y - (i ? 220 : 140), 'হাত ১টি', 'p', S.P(1, 0.4 + 0.2 * i, 0.55 + 0.2 * i), 42); });
  if (t >= S.A(3)) { u += termK('যোজনী', 'Valency', S.P(3, 0.05, 0.25), 1, 1560, 200); u += labK(960, 860, `যোজনী: H ${cq8('১', 'p')}, Cl ${cq8('১', 'p')}`, 'w', S.P(3, 0.5, 0.65), 48); }
  return { gl: true, svg: s, ui: u };
});
