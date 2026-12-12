/* ১ক: the opening question. On the study table the khata's page shows H₂O, written letter by letter (no hand, no pen); the camera
   goes to the glass of water beside it; inside it, one water molecule (studio, enlarged), every atom with its symbol. */
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "পানিতে H দুটি কেন?",
  screen: "শহরের ফ্ল্যাটে পড়ার টেবিল: খোলা খাতায় H, ২, O একে একে ফুটে ওঠে (H₂O); ক্যামেরা পাশের পানির গ্লাসে জুম করে; তারপর নেভি স্টুডিওতে একটি পানির অণুর মডেল ঘোরে: লাল O, দুটি সাদা H, প্রতিটিতে প্রতীক; 'স্কেল অনুযায়ী নয়'। শেষে প্রশ্ন-কার্ড: পানিতে H দুটি আর O একটি কেন? HO বা HO₂ নয় কেন?" }, [
  { c: "ধরো, তুমি পড়ার টেবিলে বসে খাতায় পানির সংকেত লিখলে: H₂O।" },
  { c: "পাশের গ্লাসের পানির প্রতিটি অণুতে আছে দুটি হাইড্রোজেন পরমাণু আর একটি অক্সিজেন পরমাণু।" },
  { c: "কিন্তু কেন ঠিক দুটি H আর একটি O?" },
  { c: "পানি HO বা HO₂ হয় না কেন?", d: 7 }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(1) + 3.2) {
    const c0 = CV88.desk([-0.02, 1.08, 0.02], [-0.02, 0.77, -0.52], 44), c1 = CV88.desk([0.27, 0.92, -0.2], [0.25, 0.82, -0.55], 36);
    const cam = W3.mix(c0, c1, ease(pr(t, S.A(1), S.A(1) + 3.0)));
    const w = t < S.A(0) + 0.5 ? 0 : Math.min(3, Math.floor(1 + 3 * S.P(0, 0.25, 0.7)));
    const P = W3.frame({ cam, v88: { desk: { write: w } } });
    if (t < S.A(1)) { const r = tag3(P, [Q88.DESK - 0.06, 0.765, -0.52], 260, -230, 'পানির সংকেত', 'b', S.P(0, 0.75, 0.9), 44); s += r.s; u += r.u; }
    return { gl: true, svg: s, ui: u };
  }
  const k = pr(t, S.A(1) + 3.2, S.A(1) + 4.2), ry = 0.5 * Math.sin(t * 0.4);
  const M = molBuild([{ m: 'H2O', at: [0, 1.25, 0], L: 0.34 }], ry);
  const P = W3.frame({ cam: stuCam(1.7 - 0.1 * k, 1.05, 0, 0.0, 40), v88: { mol: { atoms: M.atoms, bonds: M.bonds, ry } } });
  s += molTags(P, M.tags, k);
  u += labK(960, 190, 'একটি পানির অণু (অনেক বড় করে)', 'w', k, 44) + labK(1690, 120, 'স্কেল অনুযায়ী নয়', 'w', k, 40);
  if (t >= S.A(2)) u += card(`<div style="font-size:58px">পানিতে H দুটি আর O একটি কেন?<br>${fm8('HO')} বা ${fm8('HO2')} নয় কেন?</div>`, S.P(2, 0.3, 0.5), 1, 700, 1300, 58);
  return { gl: true, svg: s, ui: u };
});
