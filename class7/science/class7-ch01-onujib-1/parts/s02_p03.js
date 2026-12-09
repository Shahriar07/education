/* ২গ: আদিজীব; the five নিম্নশ্রেণির জীব; today: virus and bacteria */
part('s02_p03', { scene: 2, label: '২গ', last: true, title: "আদিজীব ও নিম্নশ্রেণির জীব",
  screen: "ক্যামেরা অভিনেত্র থেকে বেরিয়ে আবার বিজ্ঞানাগারে, অণুবীক্ষণ যন্ত্র পুরো দেখা যায়; টার্ম কার্ড আদিজীব। তারপর ক্রিম পটভূমিতে পাঁচটি কার্ড, প্রতিটিতে ছোট রঙিন ছবি: ভাইরাস, ব্যাকটেরিয়া, ছত্রাক, শৈবাল, অ্যামিবা; টার্ম কার্ড নিম্নশ্রেণির জীব। শেষে প্রথম দুটি উজ্জ্বল, বাকি তিনটি ম্লান।" }, [
  { c: "পৃথিবীতে জীবনের শুরু হয়েছিল এই অণুজীবদের থেকেই।" },
  { c: "তাই অণুজীবদের আদিজীবও বলা হয়।" },
  { c: "ভাইরাস, ব্যাকটেরিয়া, ছত্রাক, শৈবাল আর অ্যামিবা, এদের বলে নিম্নশ্রেণির জীব।" },
  { c: "আজ আমরা দেখব প্রথম দুটি: ভাইরাস আর ব্যাকটেরিয়া।" }
], function (t, S) {
  if (t < S.A(2)) {
    const k = ease(S.P(0, 0, 0.7));
    const cam = W3.mix(CV71.lEye(0.01), CV71.lOrbit(0.5, 0.75, 0.4), k);
    W3.frame({ cam, v71: { lab: { drop: true } } });
    let u = '';
    if (t >= S.A(1)) u += termK('আদিজীব', 'Primitive organisms', S.P(1, 0.1, 0.3), 1, 960, 300);
    return { gl: true, svg: k < 0.15 ? `<rect width="1920" height="1080" fill="#fffdf2" opacity="${(1 - k / 0.15).toFixed(2)}"/>` : '', ui: u };
  }
  let s = defs71() + bg2(), u = '';
  const pics = [
    (x, y) => virTadpole(x, y + 10, 90),
    (x, y) => bacillus(x - 30, y - 20, 110, 40, 0.3) + coccus(x + 50, y + 30, 22),
    (x, y) => `<g><rect x="${x - 70}" y="${y + 40}" width="140" height="14" rx="6" fill="#d8c08a"/>` + [-40, 0, 38].map((d, i) => `<line x1="${x + d}" y1="${y + 40}" x2="${x + d}" y2="${y - 30 + i * 12}" stroke="#a88a5f" stroke-width="5"/><circle cx="${x + d}" cy="${y - 36 + i * 12}" r="${16 - i * 2}" fill="#5a5048" stroke="#2f2a26" stroke-width="3"/>`).join('') + '</g>',
    (x, y) => spirogyra(x - 110, y, 5, 44, 30, 0),
    (x, y) => amoeba(x, y, 70, t, 1)];
  const names = ['ভাইরাস', 'ব্যাকটেরিয়া', 'ছত্রাক', 'শৈবাল', 'অ্যামিবা'], keys = ['v', 't', 'o', 'o', 'o'];
  u += termK('নিম্নশ্রেণির জীব', 'Lower organisms', S.P(2, 0.65, 0.8), 1 - S.P(3, 0, 0.1), 960, 270);
  names.forEach((n, i) => { const p = S.P(2, 0.05 + i * 0.1, 0.2 + i * 0.1), x = 260 + i * 350, y = 600, dim = t >= S.A(3) && i > 1 ? 1 - 0.65 * S.P(3, 0.2, 0.5) : 1;
    if (p <= 0) return;
    s += `<rect x="${x - 160}" y="${y - 170}" width="320" height="400" rx="34" fill="#fff" stroke="${K2C[keys[i]].b}" stroke-width="5" opacity="${(cl(p * 2) * dim).toFixed(2)}"/>`;
    s += `<g opacity="${(cl(p * 2) * dim).toFixed(2)}">${pics[i](x, y - 10)}</g>`;
    u += labK(x, y + 175, n, keys[i], cl(p * 2) * dim, 46); });
  if (t >= S.A(3)) u += `<div class="abs" style="left:${260 - 175}px;top:${600 - 195}px;width:700px;height:450px;border:8px solid #3FB8A8;border-radius:44px;opacity:${S.P(3, 0.3, 0.5).toFixed(2)}"></div>`;
  return { svg: s, ui: u };
});
