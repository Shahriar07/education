/* ৭ক: the opening puzzle asked again in full; a drop of the দই under the microscope: rod bacteria; they multiplied through the night */
const KIT_AM = { hour: 31, dawn: 1, lamp: 0, set: 1, lid: { x: 0.32, y: -0.068, z: -0.17 }, spoon: null, full: false };
part('s07_p01', { scene: 7, label: '৭ক', first: true, title: "দই বানাল কে?",
  screen: "সকালের রান্নাঘর, জমে যাওয়া দইয়ের বাটি; প্রশ্ন-কার্ড \"সারা রাতে কে দুধকে দই বানাল?\"। ক্যামেরা বাটির ওপরে নেমে আসে, তারপর গোল অণুবীক্ষণ দৃশ্যে: টিল দণ্ডের মতো ব্যাকটেরিয়ার ছবি, প্রথমে অল্প, তারপর ভাগ হয়ে হয়ে অনেক; ছোট ঘড়ির মতো লেখা রাত ১০টা থেকে সকাল ৭টা। বাক্যের শেষে সবুজ টিক আর ট্যাগ \"উপকার: দই তৈরি\"।" }, [
  { c: "এবার সেই ধাঁধায় ফিরি। রাতে দুধে এক চামচ দই মিশিয়ে ঢেকে রেখেছিলে।" },
  { c: "তাহলে সারা রাতে কে দুধকে দই বানাল?", d: 4.6 },
  { c: "দইয়ের এক ফোঁটা অণুবীক্ষণে দেখো। এই দণ্ডগুলো ব্যাকটেরিয়ার ছবি।" },
  { c: "এরা এসেছিল চামচের দই থেকে। সারা রাত ভাগ হয়ে হয়ে বেড়েছে, আর দুধ জমিয়ে দই বানিয়েছে।" }
], function (t, S) {
  if (t < S.A(2)) {
    const k = S.P(0, 0, 1), cam = t < S.A(1) ? W3.mix(CV71.kWide(), CV71.kBowl(0.5, 0.3), ease(k)) : W3.mix(CV71.kBowl(0.5, 0.3), CV71.kTop(0.3), ease(S.P(1, 0.4, 1)));
    W3.frame({ cam, v71: { kit: KIT_AM } });
    let u = '';
    if (t >= S.A(1)) u += card('সারা রাতে কে দুধকে দই বানাল?', S.P(1, 0, 0.15), 1, 150, 1200, 62);
    const w = S.P(1, 0.75, 1);
    return { gl: true, svg: w > 0 ? `<rect width="1920" height="1080" fill="#fffdf2" opacity="${w.toFixed(2)}"/>` : '', ui: u };
  }
  /* rods that double: 4 at 10 pm; each step every sentence-share, up to 64 */
  const g = t < S.A(3) ? 0 : S.P(3, 0.1, 0.85), n = Math.round(4 * Math.pow(2, 4 * g)), r = 400;
  let inner = '';
  for (let i = 0; i < n; i++) { const a = i * 2.39996, rr = Math.sqrt((i + 0.5) / 64) * r * 0.9, x = rr * Math.cos(a), y = rr * Math.sin(a) * 0.95;
    inner += bacillus(x + 4 * Math.sin(t + i), y + 4 * Math.cos(t * 0.8 + i), 70, 22, a * 1.7 + 0.1 * Math.sin(t * 0.5 + i), 1, 't'); }
  let s = defs71() + eyeView(r, `<g transform="translate(960,520)"><circle r="${r}" fill="#fbf6e6"/>${inner}</g>`), u = '';
  if (t >= S.A(3)) { const h = 22 + 9 * g, hh = Math.floor(h) % 24, h12 = hh % 12 || 12;
    u += labK(1560, 300, `${BN(h12)}টা ${hh >= 19 || hh < 5 ? '(রাত)' : '(সকাল)'}`, 'y', S.P(3, 0, 0.08), 50);
    u += labK(1560, 400, `${BN(n)}টি`, 't', S.P(3, 0, 0.08), 50); }
  u += labK(360, 300, 'ব্যাকটেরিয়া', 't', S.P(2, 0.45, 0.6), 50);
  u += notScale(1480, 880, S.P(2, 0.3, 0.45));
  if (t >= S.A(3)) { s += tickMark(360, 450, 1.2, S.P(3, 0.85, 0.92)); u += labK(360, 560, 'উপকার: দই তৈরি', 'g', S.P(3, 0.88, 0.95), 50); }
  return { svg: s, ui: u };
});
