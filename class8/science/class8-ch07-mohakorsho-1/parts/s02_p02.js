/* ২খ: everything pulls everything. The Sun and the Earth in space (the Sun much larger, the Earth's lit half towards it, "স্কেল
   অনুযায়ী নয়"), pink arrows both ways, the Earth moving on its orbit; then two mangoes on a table, a tiny pull; term card মহাকর্ষ. */
part('s02_p02', { scene: 2, label: '২খ', title: "সবকিছুই সবকিছুকে টানে",
  screen: "মহাকাশ: বাঁয়ে বড় সূর্য, ডানে পৃথিবী নিজের কক্ষপথে চলে, দিনের দিক সূর্যমুখী; দুই দিকে গোলাপি তীর; 'স্কেল অনুযায়ী নয়'। তারপর 3D টেবিলে দুটি পাকা আম, মাঝে দুই দিকে খুব ছোট গোলাপি তীর, লেবেল 'খুব ছোট টান, চোখে পড়ে না'। টার্ম কার্ড: মহাকর্ষ / Gravitation।" }, [
  { c: "আসলে মহাবিশ্বের প্রতিটি বস্তু অন্য প্রতিটি বস্তুকে নিজের দিকে টানে।" },
  { c: "সূর্য পৃথিবীকে টানে, পৃথিবীও সূর্যকে টানে। এই টানেই পৃথিবী সূর্যের চারদিকে ঘোরে।" },
  { c: "টেবিলের দুটি আমও একে অপরকে টানে। কিন্তু সে টান এত ছোট যে চোখে পড়ে না।" },
  { c: "বস্তুদের মধ্যে এই টানের নাম মহাকর্ষ।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(2)) {
    s += space87();
    const sx = 330, sy = 560, R = 900, a = -0.32 + 0.22 * S.P(0, 0, 1) + 0.22 * (t >= S.A(1) ? S.P(1, 0, 1) : 0);
    s += `<path d="M ${F(sx + R * Math.cos(-0.6))} ${F(sy + R * Math.sin(-0.6))} A ${R} ${R} 0 0 1 ${F(sx + R * Math.cos(0.6))} ${F(sy + R * Math.sin(0.6))}" fill="none" stroke="#7FD1FF" stroke-width="4" stroke-dasharray="6 14" opacity=".55"/>`;
    s += sun2D(sx, sy, 230);
    const ex = sx + R * Math.cos(a), ey = sy + R * Math.sin(a);
    s += earth2D(ex, ey, 70, Math.atan2(sy - ey, sx - ex), 0, t * 0.6, 1, 'e1');
    u += labK(sx, sy + 320, 'সূর্য', 'y', 1, 46) + labK(ex, ey + 125, 'পৃথিবী', 'b', 1, 46);
    const o = t >= S.A(1) ? S.P(1, 0, 0.12) : 0, ux = (sx - ex) / Math.hypot(sx - ex, sy - ey), uy = (sy - ey) / Math.hypot(sx - ex, sy - ey);
    s += farrow(ex + ux * 90, ey + uy * 90, ex + ux * 250, ey + uy * 250, o) + farrow(sx - ux * 260, sy - uy * 260, sx - ux * 420, sy - uy * 420, o);
    u += labK(1690, 130, 'স্কেল অনুযায়ী নয়', 'w', 1, 40);
    if (t < S.A(1)) u += labK(960, 200, 'প্রতিটি বস্তু অন্য প্রতিটিকে টানে', 'p', S.P(0, 0.2, 0.35), 48);
    return { svg: s, ui: u };
  }
  const cam = W3.mix(CV87.tbl([0, 1.25, 0.9], [0, 0.82, -0.75], 40), CV87.tbl([0, 1.05, 0.45], [0, 0.83, -0.75], 40), ease(S.P(2, 0, 0.8)));
  const P = W3.frame({ cam, v87: { tbl: { show: 'mango', gap: 0.22 } } });
  const [ax, ay] = P(Q87.TBL - 0.22, 0.82, -0.75), [bx, by] = P(Q87.TBL + 0.22, 0.82, -0.75);
  const o = S.P(2, 0.35, 0.5), mid = (ax + bx) / 2;
  s += farrow(ax + 90, ay, ax + 130, ay, o) + farrow(bx - 90, by, bx - 130, by, o);
  u += labK(mid, ay - 170, 'খুব ছোট টান, চোখে পড়ে না', 'p', o, 46);
  u += termK('মহাকর্ষ', 'Gravitation', S.P(3, 0.05, 0.2), 1, 960, 330);
  return { gl: true, svg: s, ui: u };
});
