/* ৪ক: village: a torch in load-shedding; city: the TV remote; their batteries are dry cells. The wrong belief: electricity is
   stored inside the battery like water in a pot (red cross). */
part('s04_p01', { scene: 4, label: '৪ক', first: true, title: "ভুল ধারণা: ব্যাটারিতে বিদ্যুৎ ভরা?",
  screen: "গ্রামের অন্ধকার ঘর: লোডশেডিংয়ে টেবিলে টর্চ; তারপর শহরের টেবিলে রিমোট, টর্চ, খেলনা গাড়ি; ট্যাগ 'ব্যাটারি = শুষ্ক কোষ'। তারপর 2D: ব্যাটারির ভেতরে নীল 'বিদ্যুৎ' ভরা পাত্রের ছবি, লেবেল 'অনেকে ভাবে', তার উপর লাল ক্রস।" }, [
  { c: "লোডশেডিং হলে গ্রামের ঘরে টর্চ জ্বলে। শহরের ঘরে রিমোটেও ব্যাটারি।" },
  { c: "এই ব্যাটারিগুলোকে বলে শুষ্ক কোষ।" },
  { c: "অনেকে ভাবে, ব্যাটারির ভেতরে বিদ্যুৎ ভরে রাখা থাকে, পানির পাত্রে পানির মতো। আসলে কি তাই?", d: 3 }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(0) + 5) { const P = W3.frame({ cam: CV88.vroom([-0.25, 1.0, 0.2], [-0.25, 0.8, -0.5], 40), v88: { vroom: { h: 0.11, lit: false, t, torch: true, shelf: false, amb: 0.12 } } }); void P;
    u += labK(500, 300, 'লোডশেডিং: টর্চ', 'y', S.P(0, 0.05, 0.2), 46); return { gl: true, svg: s, ui: u }; }
  if (t < S.A(2)) { const P = W3.frame({ cam: CV88.desk([-0.05, 1.3, 0.1], [-0.05, 0.77, -0.6], 44), v88: { desk: { khata: false, glass: false, gadg: true } } }); void P;
    u += labK(960, 240, 'রিমোট, টর্চ, খেলনা গাড়ি', 'w', S.P(0, 0.5, 0.65), 46);
    if (t >= S.A(1)) u += labK(960, 760, 'ব্যাটারি = শুষ্ক কোষ', 'b', S.P(1, 0.1, 0.25), 50);
    return { gl: true, svg: s, ui: u }; }
  s = bg2(); const p = S.P(2, 0, 0.2);
  s += `<g opacity="${p.toFixed(2)}"><rect x="760" y="250" width="400" height="560" rx="40" fill="#2f6fd0" stroke="#fff" stroke-width="8"/><rect x="900" y="210" width="120" height="44" rx="10" fill="#c9cdd4"/>` +
    `<rect x="790" y="${F(810 - 480 * S.P(2, 0.1, 0.5))}" width="340" height="${F(480 * S.P(2, 0.1, 0.5) - 30)}" rx="20" fill="${G88('b')}" opacity="0.7"/></g>`;
  u += labK(960, 520, 'বিদ্যুৎ ভরা?', 'b', S.P(2, 0.3, 0.45), 50) + labK(960, 150, 'অনেকে ভাবে', 'r', S.P(2, 0.05, 0.2), 48);
  s += crossBig(960, 520, S.P(2, 0.75, 0.9));
  return { svg: s, ui: u };
});
