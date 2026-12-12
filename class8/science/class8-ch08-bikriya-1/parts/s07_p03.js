/* ৭গ: the student's turn: Mg (২) and Cl (১): the valencies cross → MgCl₂; the model in the studio, every hand held. */
part('s07_p03', { scene: 7, label: '৭গ', last: true, title: "তোমার পালা: MgCl₂",
  screen: "প্রশ্ন-কার্ড: ম্যাগনেসিয়াম (২) আর ক্লোরিন (১) জুড়লে সংকেত কী? বাঁয়ে Mg² আর Cl¹, গোলাপি তীর আড়াআড়ি → Mg₁Cl₂ = MgCl₂। ডানে স্টুডিওর মডেল: ধূসর Mg-এর দুই হাতে দুটি সবুজ Cl এসে ধরে, সবুজ টিক।" }, [
  { c: "এবার তোমার পালা। ম্যাগনেসিয়ামের যোজনী ২, ক্লোরিনের ১। সংকেত কী হবে?", d: 8.5 },
  { c: "যোজনী আড়াআড়ি নামালে Mg₁Cl₂, মানে MgCl₂।" },
  { c: "Mg-এর দুই হাতে দুটি Cl, আর প্রতিটি Cl-এর এক হাত। সব হাত ধরা।" }
], function (t, S) {
  let s = '', u = '';
  const k = S.P(2, 0.05, 0.6);
  const M = molBuild([t >= S.A(2) ? molJoin('MgCl2', [0, 1.25, 0], k, 0.34, { s: 1.25 }) : atomFree('Mg', [0, 1.25, 0], 2, { s: 1.25 })], 0.2 * Math.sin(t * 0.3));
  const P = W3.frame({ cam: stuCam(2.5, 1.2, -0.62, 0, 40), v88: { mol: { atoms: M.atoms, bonds: M.bonds, hands: M.hands, ry: 0.2 * Math.sin(t * 0.3) } } });
  s += molTags(P, M.tags);
  const r = cross88(480, 280, 'Mg', 2, 'Cl', 1, S.P(1, 0.05, 0.45), S.P(0, 0.05, 0.2)); s += r.s; u += r.u;
  if (t >= S.A(1)) u += `<div class="abs" style="left:180px;top:560px;width:600px;text-align:center;color:${INKG};font-weight:700;font-size:100px;opacity:${S.P(1, 0.45, 0.6).toFixed(2)}">${fm8('Mg1Cl2')} = ${cq8(fm8('MgCl2'), 'g')}</div>`;
  if (t < S.A(1)) u += card(`<div style="font-size:54px">Mg (২) আর Cl (১): সংকেত কী?</div>`, S.P(0, 0.3, 0.45), 1, 760, 1000, 54);
  if (t >= S.A(2)) { s += tickBig(1340, 820, S.P(2, 0.7, 0.85)); u += labK(1340, 700, 'সব হাত ধরা', 'g', S.P(2, 0.65, 0.8), 44); }
  return { gl: true, svg: s, ui: u };
});
