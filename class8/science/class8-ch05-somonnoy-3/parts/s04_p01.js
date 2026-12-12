/* ৪ক: the wrong belief shown and failing: the message goes from the finger up the cord to the brain and back down; a long path, the hand
   moves late (a clock counts the steps: the dot takes 3 times as long), red cross. The schematic: brain top right, the cord down from it,
   the finger with the needle at the left, the arm's muscle below it. */
const MIS853 = { bx: 1420, by: 205, cx: 1420, top: 330, mid: 560, low: 770, fx: 380, fy: 560, mx: 380, my: 770 };
function misPic(o = 1) {
  const M = MIS853; let s = brainSide(M.bx, M.by, 0.55, o);
  s += `<g opacity="${cl(o).toFixed(2)}"><rect x="${M.cx - 34}" y="${M.top}" width="68" height="${960 - M.top}" rx="30" fill="#f4efe8" stroke="#c9bfb5" stroke-width="5"/><rect x="${M.cx - 12}" y="${M.top + 16}" width="24" height="${960 - M.top - 32}" rx="10" fill="#b0a3a8"/>`;
  /* the finger tip on the needle, the arm muscle */
  s += `<ellipse cx="${M.fx}" cy="${M.fy}" rx="80" ry="44" fill="#e9b796" stroke="#a86a48" stroke-width="5"/><line x1="${M.fx + 10}" y1="${M.fy + 44}" x2="${M.fx + 20}" y2="${M.fy + 120}" stroke="#8a929c" stroke-width="7" stroke-linecap="round"/>`;
  s += `<path d="M${M.mx - 130} ${M.my} Q${M.mx} ${M.my - 60} ${M.mx + 130} ${M.my} Q${M.mx} ${M.my + 60} ${M.mx - 130} ${M.my} Z" fill="#d9746b" stroke="#8e3a33" stroke-width="5"/></g>`;
  return s;
}
const MPATH = { sensIn: () => [[MIS853.fx + 80, MIS853.fy], [MIS853.cx - 18, MIS853.fy]],
  upBrain: () => [[MIS853.cx - 18, MIS853.fy], [MIS853.cx - 18, MIS853.top + 10], [MIS853.bx - 10, MIS853.by + 60]],
  downBrain: () => [[MIS853.bx + 10, MIS853.by + 60], [MIS853.cx + 18, MIS853.top + 10], [MIS853.cx + 18, MIS853.low]],
  motOut: () => [[MIS853.cx + 18, MIS853.low], [MIS853.mx + 130, MIS853.my]],
  turn: () => [[MIS853.cx - 18, MIS853.fy], [MIS853.cx, MIS853.fy + 100], [MIS853.cx + 18, MIS853.low]] };
const lenOf = pts => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; };
part('s04_p01', { scene: 4, label: '৪ক', first: true, title: "ভুল ধারণা: হুকুম সবসময় মস্তিষ্ক দেয়?",
  screen: "ক্রিম পর্দা; বাঁয়ে আঙুলের ডগা আর সুই, নিচে হাতের পেশি; ডানে উপরে মস্তিষ্ক, নিচে নেমে গেছে মেরুরজ্জু। নীল বিন্দু আঙুল থেকে মেরুরজ্জু, তারপর অনেক উপরে মস্তিষ্কে, গোলাপি বিন্দু ফিরে নেমে পেশিতে। পথের লম্বা দাগ, লেবেল 'লম্বা পথ: হাত সরে দেরিতে', লাল ক্রস।" }, [
  { c: "অনেকে ভাবে, হাত সরানোর হুকুম সবসময় মস্তিষ্ক দেয়।" },
  { c: "তাহলে খবর যেত আঙুল থেকে মেরুরজ্জু হয়ে অনেক উপরে মস্তিষ্কে, তারপর ফিরে আসত।" },
  { c: "পথ লম্বা, হাত সরত দেরিতে, আঙুলে সুই আরও বিঁধত।" }
], function (t, S) {
  let s = bg2() + misPic(1), u = '';
  u += labK(380, 440, 'আঙুলে সুই', 'w', 1, 44) + labK(380, 880, 'হাতের পেশি', 'r', 1, 44);
  u += card(`<div style="font-size:52px">অনেকে ভাবে: হাত সরানোর হুকুম<br>সবসময় মস্তিষ্ক দেয়</div>`, S.P(0, 0, 0.1), t >= S.A(1) ? 0 : 1, 600, 1000, 52);
  if (t >= S.A(1)) {
    const all = [...MPATH.sensIn(), ...MPATH.upBrain(), ...MPATH.downBrain(), ...MPATH.motOut()], k = S.P(1, 0.05, 0.95);
    const a = MPATH.sensIn().concat(MPATH.upBrain().slice(1)), b = MPATH.downBrain().concat(MPATH.motOut().slice(1));
    const La = lenOf(a), Lb = lenOf(b), f = La / (La + Lb);
    s += pathTo(a, cl(k / f), NC('sens'), 10, 1) + pathTo(b, cl((k - f) / (1 - f)), NC('mot'), 10, 1);
    if (k < f) s += runDot(a, k / f, NC('sens')); else if (k < 1) s += runDot(b, (k - f) / (1 - f), NC('mot'));
    u += labK(1650, 205, 'মস্তিষ্ক', 'cer', 1, 44);
  }
  if (t >= S.A(2)) { u += labK(900, 420, 'লম্বা পথ: হাত সরে দেরিতে', 'r', S.P(2, 0.05, 0.2), 46); s += crossBig(900, 680, S.P(2, 0.45, 0.6)); }
  return { svg: s, ui: u };
});
