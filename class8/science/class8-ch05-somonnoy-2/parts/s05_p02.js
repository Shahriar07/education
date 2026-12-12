/* ৫খ: চিত্র ৫.৩, the upper row: the sense organs at the right, the central nervous system at the left; a stimulus dot (blue) crosses
   three neurons from right to left, stopping a moment at each synapse (yellow ring). Term card অনুভূতিবাহী স্নায়ু, the book's other
   name সংবেদী under it. */
const FL85 = { yT: 330, yB: 690, s: 0.55, top: [[1440, 1150], [1110, 820], [780, 490]], bot: [[480, 770], [810, 1100], [1140, 1430]] };
function flowBoxes(o = 1) {
  if (o <= 0) return '';
  const box = (x, y, w, h, html) => `<div class="abs" style="left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;box-sizing:border-box;opacity:${cl(o).toFixed(2)};background:#1b2b5c;border:4px solid #33488c;border-radius:28px;display:flex;align-items:center;justify-content:center;text-align:center;color:#fff;font-weight:700;font-size:44px;line-height:1.3">${html}</div>`;
  return box(235, 510, 330, 560, 'কেন্দ্রীয়<br>স্নায়ুতন্ত্র') + box(1690, 510, 340, 560, 'চোখ<br>কান<br>নাক<br>জিহ্বা<br>ত্বক');
}
/* the dot's path along one row, with a short stop at each synapse; k = 0..1 */
function flowPath(row, y) { const p = []; row.forEach(([a, b], i) => { p.push([a, y], [b, y]); }); return p; }
function flowDot(row, y, k, c) {
  const n = row.length, seg = 1 / n; let i = Math.min(n - 1, Math.floor(k / seg)), q = (k - i * seg) / seg;
  q = Math.min(1, q / 0.8);   /* the last fifth of each neuron's time is the stop at its synapse */
  const [a, b] = row[i]; return runDot([[a, y], [b, y]], Math.min(0.999, Math.max(0.001, q)), c, 1, 17);
}
part('s05_p02', { scene: 5, label: '৫খ', title: "চিত্র ৫.৩: খবর কেন্দ্রে যায়",
  screen: "চিত্র ৫.৩ (নীরব ট্যাগ)। বাঁয়ে বাক্স 'কেন্দ্রীয় স্নায়ুতন্ত্র', ডানে 'চোখ, কান, নাক, জিহ্বা, ত্বক'। উপরের সারিতে তিনটি নিউরন ডান থেকে বাঁয়ে; নীল বিন্দু ডান থেকে বাঁয়ে চলে, প্রতিটি সিন্যাপসে (হলুদ বৃত্ত) একটু থামে। নীল তীর আর লেবেল 'সংবেদী নিউরন তন্তু'। টার্ম কার্ড অনুভূতিবাহী স্নায়ু / Sensory nerve, নিচে ছোট 'বইয়ে সংবেদী নামেও'।" }, [
  { c: "ডানে চোখ, কান, নাক, জিহ্বা আর ত্বক। বাঁয়ে কেন্দ্রীয় স্নায়ুতন্ত্র।" },
  { c: "চোখ কিছু দেখলে উদ্দীপনা নিউরন থেকে নিউরনে কেন্দ্রের দিকে চলে।" },
  { c: "প্রতিটি সিন্যাপসে খবর এক নিউরন থেকে পরেরটায় পার হয়।" },
  { c: "যে স্নায়ু খবর কেন্দ্রে নেয়, তাকে বলে অনুভূতিবাহী স্নায়ু। এর আরেক নাম সংবেদী স্নায়ু।" }
], function (t, S) {
  let s = bg2(), u = figTag('চিত্র ৫.৩', 1) + flowBoxes(S.P(0, 0, 0.2));
  const F8 = FL85, y = F8.yT;
  F8.top.forEach(([a, b], i) => { s += neuronH(a, b, y, F8.s, S.P(0, 0.3 + i * 0.12, 0.42 + i * 0.12)); });
  if (t >= S.A(1)) { const k = t < S.A(3) ? ((t - S.A(1)) / (S.A(3) - S.A(1))) : 1; if (k < 1) s += flowDot(F8.top, y, k, NC('sens'));
    s += arrow2(1440, y - 110, 520, y - 110, S.P(1, 0, 0.3), NC('sens')); u += labK(980, y - 160, 'সংবেদী নিউরন তন্তু', 'b', S.P(1, 0.2, 0.35), 44); }
  if (t >= S.A(2)) [1130, 800].forEach(x => { s += `<circle cx="${x}" cy="${y}" r="42" fill="none" stroke="${Y}" stroke-width="6" opacity="${S.P(2, 0, 0.2).toFixed(2)}"/>`; });
  if (t >= S.A(2) && t < S.A(3)) u += labK(965, y + 110, 'সিন্যাপস', 'y', S.P(2, 0.1, 0.25), 44);
  if (t >= S.A(3)) { u += termK('অনুভূতিবাহী স্নায়ু', 'Sensory nerve', S.P(3, 0.15, 0.3), 1, 960, 760, 0.85); u += labK(960, 900, 'আরেক নাম: সংবেদী স্নায়ু', 'b', S.P(3, 0.55, 0.7), 44); }
  return { svg: s, ui: u };
});
