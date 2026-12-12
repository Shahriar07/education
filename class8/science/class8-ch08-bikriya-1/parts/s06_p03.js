/* ৬গ: the opening question asked again in full, with the khata and the glass; then HO (a free hand), HO₂ (a free hand) and
   H₂O (all held) side by side in the studio. */
part('s06_p03', { scene: 6, label: '৬গ', last: true, title: "শুরুর প্রশ্নের উত্তর",
  screen: "পড়ার টেবিল আবার: খাতায় H₂O, পাশে পানির গ্লাস; প্রশ্ন-কার্ড। তারপর স্টুডিওতে তিনটি মডেল পাশাপাশি: HO (O-এর একটা হাত খালি, লাল ক্রস), HO₂ (শেষের O-এর একটা হাত খালি, লাল ক্রস), H₂O (সব হাত ধরা, সবুজ টিক)।" }, [
  { c: "এবার শুরুর প্রশ্নে ফিরি। পানিতে H দুটি আর O একটি কেন? HO বা HO₂ নয় কেন?" },
  { c: "অক্সিজেনের হাত দুটি, হাইড্রোজেনের একটি।" },
  { c: "HO-তে O-এর একটা হাত খালি থাকে। HO₂-তেও একটা O-এর এক হাত খালি।" },
  { c: "শুধু H₂O-তে সব হাত ধরা থাকে। তাই পানির সংকেত H₂O।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(1)) { const P = W3.frame({ cam: CV88.desk([0.05, 1.12, 0.2], [0.05, 0.8, -0.55], 44), v88: { desk: { write: 3 } } }); void P;
    u += card(`<div style="font-size:56px">পানিতে H দুটি আর O একটি কেন?<br>${fm8('HO')} বা ${fm8('HO2')} নয় কেন?</div>`, S.P(0, 0.25, 0.4), 1, 170, 1300, 56); return { gl: true, svg: s, ui: u }; }
  const a = 52.25 * Math.PI / 180, sa = Math.sin(a), ca = Math.cos(a);
  const HO = { m: { a: [['O', 0, 0, 0], ['H', -sa, -ca, 0]], b: [[0, 1]] }, at: [-1.0, 1.35, 0], L: 0.3, s: 1.2, free: [[0, sa, -ca, 0]] };
  const HO2 = { m: { a: [['H', -0.95, -0.35, 0], ['O', 0, 0, 0], ['O', 0.95, -0.35, 0]], b: [[0, 1], [1, 2]] }, at: [0.02, 1.35, 0], L: 0.3, s: 1.2, free: [[2, 0.5, 0.85, 0]] };
  const W = { m: 'H2O', at: [1.0, 1.35, 0], L: 0.3, s: 1.2, o: S.P(3, 0, 0.2) };
  const M = molBuild([HO, HO2, W]);
  const hands = t >= S.A(1) ? M.hands : [];
  const P = W3.frame({ cam: stuCam(2.6, 1.2, 0, 0, 40), v88: { mol: { atoms: M.atoms, bonds: M.bonds, hands } } });
  s += molTags(P, M.tags);
  [[-1.0, fm8('HO')], [0.02, fm8('HO2')], [1.0, fm8('H2O')]].forEach(([x, f], i) => { const o = i < 2 ? S.P(1, 0, 0.15) : S.P(3, 0, 0.2); const [px] = P(Q88.STU + x, 1, 0); u += `<div class="abs" style="left:${F(px - 160)}px;top:720px;width:320px;text-align:center;color:#fff;font-weight:700;font-size:76px;opacity:${o.toFixed(2)}">${f}</div>`; });
  if (t >= S.A(2)) { const [x1] = P(Q88.STU - 1.0, 1, 0), [x2] = P(Q88.STU + 0.02, 1, 0); s += crossBig(x1, 880, S.P(2, 0.2, 0.35)) + crossBig(x2, 880, S.P(2, 0.6, 0.75)); }
  if (t >= S.A(3)) { const [x3] = P(Q88.STU + 1.0, 1, 0); s += tickBig(x3, 880, S.P(3, 0.35, 0.5)); }
  return { gl: true, svg: s, ui: u };
});
