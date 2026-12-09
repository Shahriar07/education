/* ১গ: title card and "আজ যা জানব" */
part('s01_p03', { scene: 1, label: '১গ', last: true, title: "শিরোনাম ও আজ যা জানব",
  screen: "শিরোনাম কার্ড: নেভি পটভূমিতে ঘুরতে থাকা আবছা রশ্মি, তিনটি চিপ (ষষ্ঠ শ্রেণি, বিজ্ঞান, অধ্যায় ৯: আলোর ঘটনা), বড় করে \"আলোর প্রতিফলন, দর্পণ ও প্রতিবিম্ব\" (\"প্রতিফলন\" হলুদে), নিচে নিজে আঁকা হলুদ রেখা। তারপর \"আজ যা জানব\": তিনটি নম্বর দেওয়া কার্ড।" }, [
  { c: "উত্তরটা লুকিয়ে আছে আলোর প্রতিফলনে।" },
  { c: "আজ আমরা জানব তিনটি কথা।" },
  { c: "এক, আলোর প্রতিফলন ও শোষণ।" },
  { c: "দুই, প্রতিফলনের নিয়ম।" },
  { c: "তিন, দর্পণে প্রতিবিম্ব আর পেরিস্কোপ।" },
  { d: 1.2 }
], function (t, S) {
  let s = bg(NAVY), u = '';
  for (let i = 0; i < 16; i++) { const q = d => `${F(960 + 1500 * Math.cos((i * 22.5 + t * 3) * Math.PI / 180 + d))},${F(560 + 1500 * Math.sin((i * 22.5 + t * 3) * Math.PI / 180 + d))}`; s += `<polygon points="960,560 ${q(-0.05)} ${q(0.05)}" fill="#fff" opacity=".035"/>`; }
  const up = k => `opacity:${cl(k).toFixed(2)};transform:translateY(${F(30 * (1 - ease(cl(k))))}px)`;
  u += `<div class="abs trow" style="${up(pr(t, 0.3, 0.9))}"><span class="tchip">ষষ্ঠ শ্রেণি</span><span class="tchip o">বিজ্ঞান</span><span class="tchip">অধ্যায় ৯: আলোর ঘটনা</span></div>`;
  u += `<div class="abs title" style="top:232px;font-size:104px;line-height:1.22;${up(pr(t, 0.7, 1.4))}">আলোর <b>প্রতিফলন</b>,<br>দর্পণ ও প্রতিবিম্ব</div>`;
  const lw = 1100 * ease(pr(t, 1.3, 2.3)); s += `<rect x="${F(960 - lw / 2)}" y="506" width="${F(lw)}" height="12" rx="6" fill="${Y}"/>`;
  if (t >= S.A(2) - 0.6) {
    u += `<div class="abs learn" style="top:556px;${up(pr(t, S.A(2) - 0.6, S.A(2)))}">আজ যা জানব</div>`;
    u += `<div class="abs cards">` + ['আলোর প্রতিফলন ও শোষণ', 'প্রতিফলনের নিয়ম', 'দর্পণে প্রতিবিম্ব ও পেরিস্কোপ'].map((c, i) => { const p = S.P(2 + i, 0, 0.3); return `<div class="card" style="opacity:${cl(p * 3).toFixed(2)};transform:scale(${back(p).toFixed(3)})"><div class="num">${BN(i + 1)}</div>${c}</div>`; }).join('') + `</div>`;
  }
  return { svg: s, ui: u, noChip: true };
});
