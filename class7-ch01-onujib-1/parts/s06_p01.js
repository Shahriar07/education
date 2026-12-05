/* ৬ক: case 1: the virus has no cell at all, and needs an electron microscope: একারিওটা */
function caseHead(n, title, k, p) { return p > 0 ? `<div class="abs" style="left:120px;top:150px;opacity:${p.toFixed(2)};display:flex;align-items:center;gap:22px"><span style="display:inline-flex;width:86px;height:86px;border-radius:50%;background:${K2C[k].b};color:#fff;align-items:center;justify-content:center;font-size:56px;font-weight:700;padding-top:6px;box-sizing:border-box">${n}</span><span style="font-weight:700;font-size:60px;color:${K2C[k].t}">${title}</span></div>` : ''; }
function kingCard(name, alt, k, p, x = 1380, y = 560) { return p > 0 ? `<div class="abs" style="left:${x - 300}px;top:${y - 110}px;width:600px;box-sizing:border-box;text-align:center;opacity:${cl(p * 2).toFixed(2)};transform:scale(${back(p).toFixed(3)});background:${K2C[k].f};border:6px solid ${K2C[k].b};border-radius:34px;padding:24px 20px 16px;color:${K2C[k].t}"><div style="font-weight:700;font-size:72px;line-height:1.2">${name}</div><div style="font-weight:600;font-size:48px;line-height:1.3">বা ${alt}</div></div>` : ''; }
part('s06_p01', { scene: 6, label: '৬ক', first: true, title: "কেস ১: ভাইরাস, একারিওটা",
  screen: "নম্বর-বৃত্ত ১ \"ভাইরাস\"। বাঁয়ে বেগুনি ভাইরাসের ছবি (আবরণ ও হলুদ নিউক্লিক এসিড), লেবেল \"কোষ নেই\"। তারপর দুটো চিহ্ন: সাধারণ অণুবীক্ষণ যন্ত্রের পাশে লাল ক্রস, \"ইলেকট্রন অণুবীক্ষণ যন্ত্র\" লেখার পাশে সবুজ টিক। ডানে বেগুনি কার্ড একারিওটা বা অকোষীয়।" }, [
  { c: "এবার দেখি, এরা তিনটি আলাদা রাজ্যে কেন।" },
  { c: "কেস এক, ভাইরাস। এর কোনো কোষই নেই, শুধু আবরণ আর নিউক্লিক এসিড।" },
  { c: "আর এত ছোট যে সাধারণ আলোক অণুবীক্ষণ যন্ত্রেও দেখা যায় না। দেখতে লাগে ইলেকট্রন অণুবীক্ষণ যন্ত্র।" },
  { c: "তাই ভাইরাস রাজ্য একে: একারিওটা, বা অকোষীয়।" }
], function (t, S) {
  let s = defs71() + bg2(), u = '';
  u += card('তিনটি রাজ্য কেন আলাদা?', S.P(0, 0.05, 0.25), 1 - S.P(1, 0, 0.15), 380, 1100, 66);
  const o = S.P(1, 0, 0.15);
  u += caseHead('১', 'ভাইরাস', 'v', o);
  if (o > 0) { s += `<g opacity="${o.toFixed(2)}">${virusCore(520, 560, 380)}</g>`; u += labK(520, 840, 'কোষ নেই', 'v', S.P(1, 0.4, 0.55), 48); }
  if (t >= S.A(2)) { const p1 = S.P(2, 0.05, 0.2), p2 = S.P(2, 0.55, 0.7);
    u += `<div class="abs" style="left:1000px;top:360px;opacity:${p1.toFixed(2)};font-weight:700;font-size:48px;color:#0f1b3d">সাধারণ আলোক অণুবীক্ষণ যন্ত্র</div>`; s += xMark(1800, 390, 0.9, p1);
    u += `<div class="abs" style="left:1000px;top:480px;opacity:${p2.toFixed(2)};font-weight:700;font-size:48px;color:#0f1b3d">ইলেকট্রন অণুবীক্ষণ যন্ত্র</div>`; s += tickMark(1800, 510, 0.9, p2);
    u += notScale(1000, 600, p2 * (1 - S.P(3, 0, 0.1)) * 0); }
  u += kingCard('একারিওটা', 'অকোষীয়', 'v', S.P(3, 0.3, 0.5), 1380, 750);
  return { svg: s, ui: u };
});
