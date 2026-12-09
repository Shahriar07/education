/* ৩খ: two everyday disagreements settled by checking: village (kolshi and jug), city (which road the bus is faster on) */
part('s03_p02', { scene: 3, label: '৩খ', title: "যাচাই করে মেনে নেওয়া",
  screen: "গ্রাম: উঠোনে কলসি আর প্লাস্টিকের জগ; দুটি লেবেল দেওয়া চোখ (তুমি, বন্ধু) আর তাদের কথার কার্ড; 'যাচাই' কার্ডে সবুজ টিক। শহর: রাস্তায় বাস, বন্ধুর কথার কার্ড, ঘড়ির কার্ড।" }, [
  { c: "গ্রামে তোমার বন্ধু বলল, কলসির পানি জগের পানির চেয়ে বেশি ঠান্ডা। তুমি মানলে না।" },
  { c: "দুজনে যাচাই করে দেখলে, বন্ধুর কথাই ঠিক। তুমি নিজের ভুল মেনে নিলে।" },
  { c: "শহরে বন্ধু বলল, অন্য রাস্তায় বাস আগে পৌঁছায়। দুই দিন ঘড়ি ধরে দেখলেই বোঝা যাবে।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(2)) {
    const V = ROAD.VIL, cam = { pos: [V.X + 4.5, 1.25, -2.9], look: [V.X + 4.5, 0.3, -5.4], fov: 40 };
    const P = W3.frame({ cam, jugV: true });
    const [kx, ky] = P(V.X + 4.2, 0.75, -5.4), [jx, jy] = P(V.X + 4.85, 0.45, -5.3);
    u += lab(kx, ky - 20, 'কলসি', 'name', S.P(0, 0.05, 0.15)) + lab(jx, jy - 20, 'জগ', 'name', S.P(0, 0.1, 0.2));
    const a = observer(330, 760, 'বন্ধু', S.P(0, 0.1, 0.2)), b = observer(1590, 760, 'তুমি', S.P(0, 0.5, 0.6));
    s += a.svg + b.svg; u += a.ui + b.ui;
    u += `<div class="abs" style="left:120px;top:470px;width:520px;opacity:${S.P(0, 0.15, 0.3).toFixed(2)}"><div class="qcard" style="font-size:46px;padding:26px 30px 20px">কলসির পানি বেশি ঠান্ডা</div></div>`;
    u += `<div class="abs" style="left:1280px;top:470px;width:520px;opacity:${S.P(0, 0.6, 0.75).toFixed(2)}"><div class="qcard" style="font-size:46px;padding:26px 30px 20px">না, দুটোই এক রকম</div></div>`;
    if (t >= S.A(1)) { s += tick(690, 530, 34, S.P(1, 0.25, 0.4)) + cross(1840, 530, 32, S.P(1, 0.5, 0.65)); u += card('যাচাই: কলসির পানি বেশি ঠান্ডা', S.P(1, 0.1, 0.3), 1, 150, 1100, 60); }
    return { gl: true, svg: s, ui: u };
  }
  const busX = -14 + 5 * (t - S.A(2));
  const P = W3.frame({ cam: W3.third(-6), busX });
  u += `<div class="abs" style="left:300px;top:170px;width:1320px;opacity:${S.P(2, 0.05, 0.2).toFixed(2)}"><div class="qcard" style="font-size:52px;padding:28px 36px 22px">বন্ধু: অন্য রাস্তায় বাস আগে পৌঁছায়</div></div>`;
  s += `<g opacity="${S.P(2, 0.5, 0.65).toFixed(2)}"><circle cx="1650" cy="560" r="105" fill="#fff" stroke="#0f1b3d" stroke-width="8"/>${clock(1650, 560, 92, 15 * (t - S.A(2)))}</g>`;
  u += lab(1650, 700, 'ঘড়ি ধরে দেখো', 'move', S.P(2, 0.55, 0.7));
  return { gl: true, svg: s, ui: u };
});
