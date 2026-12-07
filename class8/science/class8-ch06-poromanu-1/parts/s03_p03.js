/* ৩গ: mass. On a balance, a proton model against a neutron model: about level. An electron added: the pointer does not move.
   So an atom's mass is its protons and neutrons: their sum is the mass number. (Models on a balance: beyond the book, approved.) */
part('s03_p03', { scene: 3, label: '৩গ', title: "ভর আসে প্রোটন ও নিউট্রন থেকে",
  screen: "স্কুলের পরীক্ষাগারে দাঁড়িপাল্লা, পাশ থেকে। বাঁ পাল্লায় লাল প্রোটনের মডেল, ডান পাল্লায় নীল নিউট্রনের মডেল: কাঁটা মাঝখানে, \"প্রায় সমান\"। তারপর বাঁ পাল্লায় ছোট সবুজ ইলেকট্রন: কাঁটা নড়ে না, \"ভর নগণ্য\"। ক্যামেরা কাঁটায় জুম করে, আবার পিছিয়ে আসে। শেষে টার্ম কার্ড ভরসংখ্যা।" }, [
  { c: "এবার ভরের কথা। দাঁড়িপাল্লার এক পাশে একটা প্রোটন, অন্য পাশে একটা নিউট্রন রাখলে দুই পাশ প্রায় সমান থাকে।" },
  { c: "প্রোটনের পাশে একটা ইলেকট্রন যোগ করো। কাঁটা নড়ে না, কারণ ইলেকট্রনের ভর নগণ্য।" },
  { c: "তাই পরমাণুর ভর আসে প্রোটন আর নিউট্রন থেকে। এদের সমষ্টিকে বলা হয় ভরসংখ্যা।" }
], function (t, S) {
  const pin = S.P(0, 0.25, 0.35), nin = S.P(0, 0.4, 0.5), ein = S.P(1, 0.15, 0.3);
  const L = pin > 0 ? ['p'] : [], R = nin > 0 ? ['n'] : [];
  if (ein > 0) L.push('e');
  /* the proton is a little lighter than the neutron (1 to 1.0014): the beam turns by too little to see */
  const tilt = 0;
  let cam;
  if (t < S.A(1)) cam = W3.mix(CV81.balRoom(), CV81.bal(0.95, 0.36), ease(S.P(0, 0, 0.25)));
  else if (t < S.A(2)) cam = S.P(1) < 0.6 ? W3.mix(CV81.bal(0.95, 0.36), CV81.bal(0.45, 0.17, 34), ease(S.P(1, 0.35, 0.6))) : W3.mix(CV81.bal(0.45, 0.17, 34), CV81.bal(0.95, 0.36), ease(S.P(1, 0.8, 1)));
  else cam = CV81.bal(0.95, 0.36);
  const P = W3.frame({ cam, v81: { bl: { L, R, tilt } } });
  let u = '', s = '';
  const B = [Q8.BL.X, Q8.BL.TY, Q8.BL.TZ + 0.05];
  const [lx, ly] = P(B[0] - 0.21, B[1] + 0.28, B[2]), [rx, ry] = P(B[0] + 0.21, B[1] + 0.28, B[2]);
  if (t < S.A(2)) { u += labK(lx, ly - 70, 'প্রোটন', 'r', pin, 46); u += labK(rx, ry - 70, 'নিউট্রন', 'b', nin, 46); }
  if (t < S.A(1)) u += labK(960, 200, 'প্রায় সমান', 'y', S.P(0, 0.65, 0.75), 50);
  if (t >= S.A(1) && t < S.A(2)) { u += labK(lx - 60, ly + 70, '+ ইলেকট্রন', 'g', ein, 44); const [px, py] = P(B[0], B[1] + 0.13, B[2] + 0.02); u += labK(960, 190, 'কাঁটা নড়ে না', 'y', S.P(1, 0.45, 0.55), 50); u += labK(960, 280, 'ইলেকট্রনের ভর নগণ্য', 'g', S.P(1, 0.75, 0.85), 46); }
  if (t >= S.A(2)) { u += labK(960, 210, 'প্রোটন + নিউট্রন = ভর', 'o', S.P(2, 0.05, 0.2), 50); u += termK('ভরসংখ্যা', 'Mass Number', S.P(2, 0.5, 0.62), 1, 960, 760, 0.75); }
  u += scaleNote(1440, 30, t < S.A(2) ? 1 : 0); u += labK(1700, 175, 'মডেল', 'w', t < S.A(2) ? 1 : 0, 42);
  return { gl: true, svg: s, ui: u };
});
