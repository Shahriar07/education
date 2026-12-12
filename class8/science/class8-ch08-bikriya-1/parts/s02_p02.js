/* ২খ: প্রতীক. Four rows: the English (or Latin) name, its letters lit, an arrow, the atom with its symbol; term card. */
part('s02_p02', { scene: 2, label: '২খ', title: "প্রতীক",
  screen: "নেভিতে চারটি সারি একে একে: Hydrogen (H হলুদ) → H-বল; Oxygen (O) → O-বল; Calcium (C আর a হলুদ, প্রথমটা বড় হাতের, দ্বিতীয়টা ছোট) → Ca-বল; Natrium (ল্যাটিন, সোডিয়াম) → Na-বল। শেষে টার্ম কার্ড: প্রতীক / Symbol।" }, [
  { c: "প্রতিবার মৌলের পুরো নাম লেখা কঠিন। তাই লেখা হয় এক বা দুই অক্ষরের ছোট রূপ।" },
  { c: "হাইড্রোজেনের ইংরেজি নামের প্রথম অক্ষর H, অক্সিজেনের O।" },
  { c: "দুই অক্ষর লাগলে প্রথমটা বড় হাতের, দ্বিতীয়টা ছোট হাতের: ক্যালসিয়াম, Ca।" },
  { c: "কখনো ল্যাটিন নাম থেকে নেওয়া হয়। সোডিয়ামের ল্যাটিন নাম ন্যাট্রিয়াম, তাই Na।" },
  { c: "মৌলের নামের এই সংক্ষিপ্ত রূপকে বলে প্রতীক।" }
], function (t, S) {
  let s = bg2(), u = '';
  const R = [['Hydrogen', 'H', 1, 'হাইড্রোজেন', 1], ['Oxygen', 'O', 1, 'অক্সিজেন', 1], ['Calcium', 'Ca', 2, 'ক্যালসিয়াম', 2], ['Natrium', 'Na', 2, 'সোডিয়াম (ল্যাটিন নাম)', 3]];
  R.forEach(([nm, sym, nl, bn, seg], i) => { const pre = t < S.A(seg);
    const o = pre ? 0.55 * S.P(0, 0.1 + 0.12 * i, 0.25 + 0.12 * i) : S.P(seg, 0, 0.15) * (t >= S.A(4) ? 0.85 : 1); y = 160 + i * 172, lit = S.P(seg, 0.2, 0.4) > 0 && (i !== 1 || S.P(1, 0.5, 0.65) > 0);
    if (pre) { u += `<div class="abs" style="left:260px;top:${y}px;color:${INKG};font-weight:700;font-size:72px;opacity:${o.toFixed(2)}">${nm}</div>`; return; }
    const word = nm.split('').map((ch, j) => j < nl ? `<span style="color:${lit ? C88('y') : INKG}">${ch}</span>` : `<span style="opacity:.7">${ch}</span>`).join('');
    u += `<div class="abs" style="left:260px;top:${y}px;width:620px;color:${INKG};font-weight:700;font-size:72px;opacity:${o.toFixed(2)};font-family:'Hind Siliguri',Arial">${word}</div>`;
    u += `<div class="abs" style="left:260px;top:${y + 86}px;color:${INK2G};font-weight:600;font-size:40px;opacity:${o.toFixed(2)}">${bn}</div>`;
    const a = S.P(seg, 0.3, 0.55) * (i === 1 ? cl(S.P(1, 0.55, 0.75) * 3) : 1); s += arrow2(830, y + 55, 830 + 180 * a, y + 55, o * cl(a * 5), G88('y'));
    s += mol2D(1150, y + 62, 210, sym, o * cl(a * 1.5 - 0.5)); });
  if (t >= S.A(4)) u += termK('প্রতীক', 'Symbol', S.P(4, 0.1, 0.3), 1, 1560, 460);
  return { svg: s, ui: u };
});
