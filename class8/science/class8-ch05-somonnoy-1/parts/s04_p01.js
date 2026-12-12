/* ৪ক: do plants move? stimuli (light, water, gravity) cause a stimulation, and so movement and growth: tropic movement */
part('s04_p01', { scene: 4, label: '৪ক', first: true, title: "উদ্ভিদও সাড়া দেয়",
  screen: "প্রশ্ন-কার্ড \"গাছ কি নড়াচড়া করে?\"। তারপর বাঁয়ে তিনটি উদ্দীপকের চিহ্ন একে একে: সূর্য (আলো, হলুদ), পানির ফোঁটা (পানি, নীল), নিচে মাটির দিকে তীর (অভিকর্ষ, বেগুনি); তীর গিয়ে মাঝের বাক্স \"উদ্দীপনা\", আরেক তীরে ডানে \"চলন ও বৃদ্ধি\": একটা কাণ্ডের আগা আলোর দিকে বেঁকে যায়। শেষে টার্ম কার্ড ট্রপিক চলন / Tropic movement।" }, [
  { c: "গাছ কি নড়াচড়া করে?", d: 5 },
  { c: "প্রাণীর মতো হেঁটে বেড়ায় না ঠিকই। কিন্তু উদ্ভিদও চারপাশের পরিবর্তন টের পায়।" },
  { c: "আলো, পানি আর অভিকর্ষ, এরা বাইরের উদ্দীপক।" },
  { c: "উদ্দীপক উদ্ভিদে উদ্দীপনা সৃষ্টি করে। ফলে উদ্ভিদের চলন আর বৃদ্ধি হয়।" },
  { c: "উদ্দীপনায় উদ্ভিদের এই চলনকে বলে ট্রপিক চলন।" }
], function (t, S) {
  let s = bg2(), u = '';
  if (t < S.A(1) + 0.3) u += qcard2('গাছ কি নড়াচড়া করে?', S.P(0, 0.05, 0.2), 1 - S.P(1, 0, 0.05), 380, 1100, 72);
  const ic = [['light', 'আলো', 'y'], ['water', 'পানি', 'b'], ['grav', 'অভিকর্ষ', 'v']];
  if (t >= S.A(1)) { s += panelS(110, 200, 470, 650, S.P(1, 0, 0.2)); u += labK(345, 250, 'উদ্দীপক', 'w', S.P(1, 0, 0.2), 48); }
  ic.forEach(([k, nm, c], i) => { const p = t >= S.A(2) ? S.P(2, 0.05 + 0.2 * i, 0.2 + 0.2 * i) : 0, y = 390 + i * 190; s += stimIcon(255, y, k, p, 46, t); u += labK(430, y, nm, c, p, 48); });
  const dm = t >= S.A(4) ? 1 - 0.75 * S.P(4, 0.2, 0.35) : 1, p3 = (t >= S.A(3) ? S.P(3, 0, 0.2) : 0) * dm, p4 = t >= S.A(3) ? S.P(3, 0.45, 0.65) : 0;
  s += arrow2(600, 520, 740, 520, p3, '#55607a');
  if (p3 > 0) u += `<div class="abs" style="left:760px;top:440px;width:400px;height:160px;box-sizing:border-box;opacity:${p3.toFixed(2)};background:#FFF4D6;border:5px solid #E9B12E;border-radius:30px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:56px;color:#6E4C00">উদ্দীপনা</div>`;
  s += arrow2(1180, 520, 1320, 520, p4, '#55607a');
  if (t >= S.A(3)) { s += panelS(1340, 200, 470, 650, p4); u += labK(1575, 250, 'চলন ও বৃদ্ধি', 'g', p4, 46);
    const k = 0.9 * ease(t >= S.A(3) ? S.P(3, 0.6, 1) : 0) + 0.0; s += `<g opacity="${p4.toFixed(2)}">` + `<rect x="1400" y="770" width="350" height="40" rx="12" fill="#8a6a45"/>` + stem2(shoot2(1600, 775, 400, k), 1) + stimIcon(1420, 330, 'light', 1, 34, t) + `</g>`; }
  if (t >= S.A(4)) u += termK('ট্রপিক চলন', 'Tropic movement', S.P(4, 0.25, 0.4), 1, 960, 560, 1);
  return { svg: s, ui: u };
});
