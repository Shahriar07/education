/* ১ক: the opening puzzle. A money plant in a pot by the grill window of your room; the sunlight comes in only through the window.
   Seen from the side, the window at the left: at first the vine tips lean to the window (left). The pot turns round by itself
   (no hand), so the tips point into the room (right). Day by day (day and night shown) the growing tips rise and curl back to
   the window. Each of the three states has its arrow and label. Then the question card. */
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "জানালার পাশের মানিপ্ল্যান্ট",
  screen: "শহরের ফ্ল্যাটের পড়ার ঘর, বাঁ দেয়ালে গ্রিল দেওয়া জানালা, রোদ শুধু জানালা দিয়েই ঢোকে (হলুদ রশ্মি, 'আলো')। পাশ থেকে দেখা, জানালা ছবির বাঁয়ে। প্রথমে লতার ডগা জানালার দিকে (সবুজ তীর, 'ডগা জানালার দিকে')। টব নিজেই আধপাক ঘুরে যায়, ডগা এখন ঘরের ভেতরের দিকে (লাল তীর)। দিনের গণনা ১ থেকে ৪, দিনে রোদ, রাতে অন্ধকার; নতুন বাড়া ডগা উপরে উঠে আবার জানালার দিকে বাঁকে (সবুজ তীর, 'ডগা আবার জানালার দিকে')। শেষে প্রশ্ন-কার্ড।" }, [
  { c: "ধরো, তোমার ঘরে জানালার পাশে টবে একটা মানিপ্ল্যান্ট। লতার ডগাগুলো জানালার দিকে ঝুঁকে আছে।" },
  { c: "তুমি টবটা ঘুরিয়ে দিলে। এখন ডগাগুলো ঘরের ভেতরের দিকে।" },
  { c: "কয়েক দিন পর দেখো, ডগাগুলো আবার জানালার দিকে ঘুরে গেছে।" },
  { c: "গাছের তো চোখ নেই, মস্তিষ্ক নেই। তাহলে সে আলোর দিকে বাঁকে কীভাবে?", d: 9.5 }
], function (t, S) {
  /* the pot turns half round in sentence 2; the tips bend back over four days in sentence 3 */
  const turn = Math.PI * ease(S.P(1, 0.1, 0.55));
  const days = 4 * cl(S.P(2, 0.05, 0.8)), bend = t >= S.A(2) ? ease(cl(days / 4)) : 0;
  const night = t >= S.A(2) && days < 3.95 ? Math.pow(Math.max(0, -Math.cos(days * 2 * Math.PI)), 0.6) : 0;
  /* the camera: the whole room first, then the side view, which stays for the comparison */
  const cam = t < S.A(1) ? W3.mix(CV85.rmWide(), CV85.rmSide(), ease(S.P(0, 0.12, 0.45))) : CV85.rmSide();
  const P = W3.frame({ cam, sun: Q85.SUN_RM, v85: { rm: true, night, plant: { turn, bend, old: 1, grow: days / 4 } } });
  let s = '', u = '';
  /* the window and the light */
  const [wx, wy] = P(Q85.RM.X - Q85.RM.W / 2, Q85.RM.WY0 + Q85.RM.WH - 0.05, Q85.RM.WZ + 0.3);
  const lo = t < S.A(3) ? (1 - night) * (t < S.A(1) ? S.P(0, 0.3, 0.45) : 1) : 0;
  if (lo > 0) CV85.rays().forEach(r => { s += path3(P, r, '#FFC83D', 7, '', lo * 0.9); });
  if (t < S.A(3)) { if (t < S.A(2)) u += labK(cl(wx, 150, 1700), cl(wy, 220, 900), 'জানালা', 'y', S.P(0, 0.1, 0.25), 44);
    const [ax, ay] = P(...CV85.rays()[0][1]); if (lo > 0) u += labK(cl(ax - 40, 150, 1700), ay + 70, 'আলো', 'y', lo, 44); }
  /* the tips: where they point, after each state is reached */
  const T = CV85.tips(), [tx, ty] = P(...T.p), sx = Math.sign(P(T.p[0] + T.d[0] * 0.1, T.p[1], T.p[2])[0] - tx) || -1;
  const st = t < S.A(1) ? ['ডগা জানালার দিকে', 'g', S.P(0, 0.62, 0.78)] : t < S.A(2) ? ['ডগা ঘরের ভেতরের দিকে', 'r', S.P(1, 0.62, 0.78)] : t < S.A(3) ? ['ডগা আবার জানালার দিকে', 'g', S.P(2, 0.82, 0.95)] : null;
  if (st && st[2] > 0) { const c = st[1] === 'g' ? '#7CE38B' : '#FF6B5E';
    s += arrow2(tx + sx * 20, ty - 30, tx + sx * 230, ty - 30, st[2], c);
    u += labK(cl(tx + sx * 170, 380, 1540), cl(ty - 110, 240, 820), st[0], st[1], st[2], 46); }
  if (t >= S.A(2) && t < S.A(3)) u += labK(1720, 90, 'দিন ' + BN(Math.min(4, 1 + Math.floor(days))), night > 0.5 ? 'b' : 'y', 1, 50);
  if (t >= S.A(3)) u += qcard2('গাছের তো চোখ নেই, মস্তিষ্ক নেই।<br><span style="color:#145C54">তাহলে সে আলোর দিকে বাঁকে কীভাবে?</span>', S.P(3, 0.1, 0.25), 1, 130, 1300, 60);
  return { gl: true, svg: s, ui: u };
});
