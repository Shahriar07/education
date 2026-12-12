/* ৩গ: a question, then bars: the product of the masses 1×, 2×, 3× gives the force 1×, 2×, 3× (F ∝ m₁m₂); the same rule for two
   pomelos on a mat (village) and two cricket balls on a table (city), tiny pink arrows between them. */
part('s03_p03', { scene: 3, label: '৩গ', title: "ভর বাড়লে বল",
  screen: "প্রশ্ন-কার্ড: একটি বস্তুর ভর দ্বিগুণ হলে বল কত? থামা। বার: ভরের গুণফল (সবুজ) ১×, ২×, ৩× আর পাশে বল (গোলাপি) ১×, ২×, ৩×। তারপর 3D: পাটিতে দুটি জাম্বুরা (গ্রাম), তারপর টেবিলে দুটি ক্রিকেট বল (শহর), মাঝে ছোট গোলাপি তীর; লেবেল 'একই নিয়ম'।" }, [
  { c: "একটা প্রশ্ন। একটি বস্তুর ভর দ্বিগুণ হলে বল কত হবে? ভাবো।", d: 7 },
  { c: "ভরের গুণফল দ্বিগুণ হলে বলও দ্বিগুণ হয়, তিনগুণ হলে বলও তিনগুণ।" },
  { c: "গ্রামে পাটিতে রাখা দুটি জাম্বুরার মধ্যেও এই টান আছে।" },
  { c: "শহরে টেবিলের দুটি ক্রিকেট বলের মধ্যেও। নিয়ম সব জায়গায় একই।" }
], function (t, S) {
  let s = bg2(), u = '';
  if (t < S.A(2)) {
    u += card(`<div style="font-size:56px">একটি বস্তুর ${cqG('ভর', 'm')} দ্বিগুণ হলে ${cqG('বল', 'F')} কত হবে?</div>`, S.P(0, 0, 0.1), t >= S.A(1) ? 0.85 : 1, 150, 1400, 56);
    if (t >= S.A(1)) { [1, 2, 3].forEach((n, i) => { const p = S.P(1, 0.05 + i * 0.22, 0.25 + i * 0.22), y = 420 + i * 170;
        s += `<rect x="560" y="${y}" width="${F(110 * n * ease(cl(p)))}" height="64" rx="14" fill="${GL('m')}"/><rect x="1180" y="${y}" width="${F(150 * n * ease(cl(p)))}" height="64" rx="14" fill="${GL('F')}"/>`;
        u += `<div class="abs" style="left:300px;width:230px;top:${y + 2}px;text-align:right;color:${GCt('m')};font-weight:700;font-size:50px;opacity:${cl(p * 3).toFixed(2)}">${BN(n)}× ভর</div><div class="abs" style="left:930px;width:220px;top:${y + 2}px;text-align:right;color:${GCt('F')};font-weight:700;font-size:50px;opacity:${cl(p * 3).toFixed(2)}">${BN(n)}× বল</div>`; });
      u += `<div class="abs" style="left:0;width:1920px;top:340px;text-align:center;color:#fff;font-weight:700;font-size:46px;opacity:${S.P(1, 0, 0.1).toFixed(2)}">${cqG('ভরের গুণফল', 'm')}&nbsp;&nbsp;→&nbsp;&nbsp;${cqG('বল', 'F')}</div>`; }
    return { svg: s, ui: u };
  }
  const pom = t < S.A(3);
  const cam = pom ? CV87.tbl([0, 1.2, 0.75], [0, 0.82, -0.75], 40) : CV87.tbl([0.05, 1.08, 0.35], [0, 0.8, -0.75], 40);
  const P = W3.frame({ cam, v87: { tbl: { show: pom ? 'pomelo' : 'cball', gap: pom ? 0.3 : 0.22 } } });
  const g = pom ? 0.3 : 0.22, r = pom ? 0.08 : 0.036, y = 0.775 + r;
  const [ax, ay] = P(Q87.TBL - g, y, -0.75), [bx, by] = P(Q87.TBL + g, y, -0.75), [cx] = P(Q87.TBL - g + r, y, -0.75);
  const rr = cx - ax, o = S.P(pom ? 2 : 3, 0.2, 0.35);
  s = farrow(ax + rr + 20, ay, ax + rr + 70, ay, o) + farrow(bx - rr - 20, by, bx - rr - 70, by, o);
  u += labK((ax + bx) / 2, ay - rr - 120, pom ? 'দুটি জাম্বুরা: খুব ছোট টান' : 'দুটি ক্রিকেট বল: একই নিয়ম', 'p', o, 46);
  u += labK(300, 200, pom ? 'গ্রাম' : 'শহর', 'w', 1, 46);
  return { gl: true, svg: s, ui: u };
});
