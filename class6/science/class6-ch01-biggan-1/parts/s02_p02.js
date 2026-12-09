/* ২খ: what knowledge is */
part('s02_p02', { scene: 2, label: '২খ', title: "জ্ঞান কী",
  screen: "নেভি পটভূমি। ওপরে 'বিজ্ঞান = বিশেষ জ্ঞান'; নিচে চারটি কার্ড একে একে: তথ্য, উপাত্ত, দক্ষতা, উপলব্ধি, প্রতিটির ওপরে ছোট ছবি।" }, [
  { c: "তাহলে বিজ্ঞান কী? বিজ্ঞান শব্দের অর্থ বিশেষ জ্ঞান। আর জ্ঞান কী?" },
  { c: "কোনো বিষয়ে তথ্য, উপাত্ত আর দক্ষতা।" },
  { c: "আর সেই বিষয়টা বুঝতে পারা, মানে উপলব্ধি। সব মিলিয়ে হয় জ্ঞান।" }
], function (t, S) {
  let s = bg(NAVY), u = '';
  u += `<div class="abs" style="left:0;width:1920px;top:170px;text-align:center;color:#fff;font-size:76px;font-weight:700;opacity:${S.P(0, 0.05, 0.25).toFixed(2)}">বিজ্ঞান = <span style="color:${Y}">বিশেষ জ্ঞান</span></div>`;
  const items = [['book', 'তথ্য', 1, 0.05], ['table', 'উপাত্ত', 1, 0.35], ['tools', 'দক্ষতা', 1, 0.65], ['bulb', 'উপলব্ধি', 2, 0.25]];
  items.forEach(([ic, w, sg, a], i) => {
    const p = S.P(sg, a, a + 0.15); if (p <= 0) return;
    const x = 330 + i * 420, y = 520;
    s += `<rect x="${x - 180}" y="${y - 130}" width="360" height="330" rx="36" fill="#1b2b5c" stroke="#33488c" stroke-width="3" opacity="${cl(p * 3).toFixed(2)}"/>`;
    s += `<g opacity="${cl(p * 3).toFixed(2)}"><circle cx="${x}" cy="${y - 10}" r="70" fill="#fff"/>${icon1(ic, x, y - 10, 0.9)}</g>`;
    u += `<div class="abs" style="left:${x - 180}px;top:${y + 80}px;width:360px;text-align:center;color:#fff;font-size:60px;font-weight:700;opacity:${cl(p * 3).toFixed(2)}">${w}</div>`;
  });
  if (t >= S.A(2)) u += `<div class="abs" style="left:0;width:1920px;top:820px;text-align:center;color:${Y};font-size:56px;font-weight:700;opacity:${S.P(2, 0.6, 0.8).toFixed(2)}">সব মিলিয়ে: জ্ঞান</div>`;
  return { svg: s, ui: u };
});
