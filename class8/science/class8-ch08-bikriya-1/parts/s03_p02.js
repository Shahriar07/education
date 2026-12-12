/* ৩খ: O with two hands → H₂O (bent, 104.5°); N three → NH₃ (pyramid); C four → CH₄ (tetrahedron); each joined from its hands,
   the book's flat structure beside each. The student guesses before each. */
part('s03_p02', { scene: 3, label: '৩খ', title: "H₂O, NH₃, CH₄",
  screen: "স্টুডিও: লাল O, গায়ে দুটি গোলাপি হাত; প্রশ্ন 'কয়টা H লাগবে?'; দুটি H এসে হাত ধরে, বাঁকা H₂O। তারপর পাশে নীল N তিন হাতে তিনটি H (NH₃, পিরামিড) আর কালো C চার হাতে চারটি H (CH₄)। প্রতিটির নিচে সংকেত আর বইয়ের মতো দাগ টানা গঠন: H–O–H, N-এ তিনটি H, C-এ চারটি H। মডেল ঘোরে।" }, [
  { c: "অক্সিজেনের হাত দুটি। তাহলে কয়টা H লাগবে? ভাবো।", d: 7 },
  { c: "দুটি। প্রতিটি হাতে একটি করে H, তৈরি হলো H₂O।" },
  { c: "নাইট্রোজেনের হাত তিনটি। তাই তিনটি H নিয়ে NH₃।" },
  { c: "কার্বনের হাত চারটি। তাই চারটি H নিয়ে CH₄।" }
], function (t, S) {
  let s = '', u = '';
  const ry = 0.25 * Math.sin(t * 0.3), kw = S.P(1, 0.05, 0.5), kn = S.P(2, 0.1, 0.6), kc = S.P(3, 0.1, 0.6);
  const items = [];
  if (t < S.A(1)) items.push(atomFree('O', [-0.75, 1.35, 0], 0, { s: 1.3, free: [[0, -Math.sin(0.912), -Math.cos(0.912), 0], [0, Math.sin(0.912), -Math.cos(0.912), 0]] }));
  else items.push(molJoin('H2O', [-0.75, 1.35, 0], kw, 0.34, { s: 1.3 }));
  if (t >= S.A(2)) items.push(molJoin('NH3', [0, 1.42, 0], kn, 0.34, { ry: 0.25, s: 1.3 }));
  if (t >= S.A(3)) items.push(molJoin('CH4', [0.78, 1.35, 0], kc, 0.34, { ry: -0.3, s: 1.3 }));
  const M = molBuild(items, ry);
  const P = W3.frame({ cam: stuCam(2.2, 1.2, 0, 0, 40, 0.38), v88: { mol: { atoms: M.atoms, bonds: M.bonds, hands: M.hands, ry } } });
  s += molTags(P, M.tags);
  if (t < S.A(1)) u += card(`<div style="font-size:58px">O-এর দুই হাতে কয়টা H?</div>`, S.P(0, 0.3, 0.45), 1, 760, 1000, 58);
  const st = [[-0.75, ['H–O–H'], fm8('H2O'), kw], [0, ['&nbsp;&nbsp;H', 'H–N–H'], fm8('NH3'), kn], [0.75, ['&nbsp;&nbsp;H', 'H–C–H', '&nbsp;&nbsp;H'], fm8('CH4'), kc]];
  st.forEach(([x, rows, f, k]) => { if (k < 0.97) return; const [px] = P(Q88.STU + x, 1, 0); const o = cl((k - 0.97) * 40);
    u += `<div class="abs" style="left:${F(px - 220)}px;top:700px;width:440px;text-align:center;color:#fff;font-weight:700;font-size:72px;opacity:${o}">${f}</div>`;
    u += struct88(px, 790, rows.map(r => r.replace(/–/g, `<span style="color:${G88('p')}">–</span>`)), o * 0.95, 52); });
  return { gl: true, svg: s, ui: u };
});
