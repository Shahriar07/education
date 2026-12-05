/* ৫খ: four shapes of virus; the diseases they cause */
part('s05_p02', { scene: 5, label: '৫খ', title: "ভাইরাসের আকার ও রোগ",
  screen: "চারটি ছবির ফ্রেম বাঁ থেকে ডানে একে একে: গোলাকার, দণ্ডাকার, ব্যাঙাচির ন্যায়, পাউরুটির ন্যায় (সব বেগুনি)। তারপর নিচে বেগুনি রোগের চিপ: বসন্ত, হাম, সর্দি, ইনফ্লুয়েঞ্জা; প্রথম তিনটির পাশে \"বাতাসে ছড়ায়\"; শেষে ধানের টুংরো, তামাকের মোজাইক।" }, [
  { c: "ভাইরাস নানা আকারের হয়।" },
  { c: "গোলাকার, দণ্ডাকার, ব্যাঙাচির মতো, আর পাউরুটির মতো।" },
  { c: "ভাইরাস মানুষের দেহে বসন্ত, হাম, সর্দি আর ইনফ্লুয়েঞ্জা রোগ ঘটায়।" },
  { c: "এর মধ্যে বসন্ত, হাম আর সর্দি বাতাসে ছড়ায়।" },
  { c: "ধানের টুংরো আর তামাকের মোজাইক রোগও হয় ভাইরাসের কারণে।" }
], function (t, S) {
  let s = defs71() + bg2(), u = '';
  const pics = [(x, y) => virRound(x, y, 70), (x, y) => virRod(x, y, 280, 46), (x, y) => virTadpole(x, y - 20, 110), (x, y) => virLoaf(x, y, 220, 140)];
  const names = ['গোলাকার', 'দণ্ডাকার', 'ব্যাঙাচির মতো', 'পাউরুটির মতো'], up = t >= S.A(2) ? ease(S.P(2, 0, 0.2)) : 0;
  names.forEach((n, i) => { const p = t < S.A(1) ? S.P(0, 0.1 + i * 0.18, 0.28 + i * 0.18) : 1, pl = S.P(1, i * 0.2, i * 0.2 + 0.2); if (p <= 0) return; const x = 300 + i * 440, y = 400 - 60 * up, k = 1 - 0.25 * up;
    s += `<g opacity="${p.toFixed(2)}" transform="translate(${x},${y}) scale(${k}) translate(${-x},${-y})"><rect x="${x - 190}" y="${y - 170}" width="380" height="340" rx="30" fill="#fff" stroke="#8C7AE6" stroke-width="5"/>${pics[i](x, y - 10)}</g>`;
    u += labK(x, y + 170 * k + 10, n, 'v', pl, 44); });
  const dz = [['বসন্ত', 1], ['হাম', 1], ['সর্দি', 1], ['ইনফ্লুয়েঞ্জা', 0]];
  if (t >= S.A(2)) dz.forEach(([n, air], i) => { const p = S.P(2, 0.3 + i * 0.12, 0.42 + i * 0.12), x = 330 + i * 420, y = 640;
    u += `<div class="abs" style="left:${x - 190}px;top:${y - 50}px;width:380px;text-align:center;opacity:${p.toFixed(2)}">${chip2(n, 'v', 52)}</div>`;
    if (air) u += `<div class="abs" style="left:${x - 190}px;top:${y + 40}px;width:380px;text-align:center;opacity:${S.P(3, 0.3 + i * 0.12, 0.42 + i * 0.12).toFixed(2)}"><span style="font-weight:700;font-size:42px;color:#174F7A">〰 বাতাসে ছড়ায়</span></div>`; });
  if (t >= S.A(4)) [['ধানের টুংরো', 640], ['তামাকের মোজাইক', 1280]].forEach(([n, x], i) => { const p = S.P(4, 0.3 + i * 0.2, 0.5 + i * 0.2);
    u += `<div class="abs" style="left:${x - 300}px;top:800px;width:600px;text-align:center;opacity:${p.toFixed(2)}">${chip2('উদ্ভিদের রোগ: ' + n, 'v', 46)}</div>`; });
  return { svg: s, ui: u };
});
