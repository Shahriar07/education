/* ১ক: the opening puzzle: one height, two measures */
part('s01_p01', { scene: 1, label: '১ক', first: true, title: "ধাঁধা: এক উচ্চতা, দুই মাপ",
  screen: "ঘরের দরজার চৌকাঠে পেনসিলের দাগ, সবচেয়ে ওপরেরটা লাল (এখনকার উচ্চতা)। পাশে দুই-মুখো ফিতা: বাঁ ধারে ইঞ্চি, ডান ধারে সেন্টিমিটার। লেবেল ৬৪ ইঞ্চি = ৫ ফুট ৪ ইঞ্চি; তারপর ফরমের কার্ড; প্রশ্ন-কার্ড।" }, [
  { c: "দরজার চৌকাঠে পেনসিলের দাগ। প্রতি বছর তোমার উচ্চতা মেপে দাগ দেওয়া হয়েছে।" },
  { c: "ফিতার এক পাশে ইঞ্চির দাগ। তোমার উচ্চতা চৌষট্টি ইঞ্চি, মানে পাঁচ ফুট চার ইঞ্চি।" },
  { c: "কিন্তু স্কুলের ফরমে লিখতে হবে মিটার আর সেন্টিমিটারে।" },
  { c: "একই উচ্চতা, দুই রকম মাপ। কোনটা লিখবে, আর কেন?", d: 6.5 }
], function (t, S) {
  const zoom = t < S.A(1) ? ease(S.P(0, 0.35, 0.9)) : 1, P = W3.frame({ cam: W3.mix(C2.doorWide(), C2.door(), zoom), k1: {}, v2: { door: true } });
  let s = '', u = '';
  const fx = K1.X + DOOR.X + DOOR.W / 2 + 0.035, tx = K1.X + DOOR.X + DOOR.W / 2 + 0.11, H = 1.626;
  const [mx, my] = P(fx, H, -2.39), [ix, iy] = P(tx - 0.015, H, -2.43), [cx, cy] = P(tx + 0.015, H, -2.43);
  s += `<line x1="${F(mx - 40)}" y1="${F(my)}" x2="${F(cx + 30)}" y2="${F(cy)}" stroke="#c0392b" stroke-width="6" stroke-dasharray="10 8" opacity="${S.P(0, 0.85, 0.95).toFixed(2)}"/>`;
  u += labK(mx - 200, my, 'এখনকার দাগ', 'y', S.P(0, 0.85, 0.95));
  if (t >= S.A(1)) u += labK(ix - 230, iy + 70, '৬৪ ইঞ্চি = ৫ ফুট ৪ ইঞ্চি', 'g', S.P(1, 0.3, 0.5));
  if (t >= S.A(2)) u += `<div class="abs" style="left:1180px;top:240px;width:640px;background:#fffdf4;border:3px solid #e6dcc6;border-radius:18px;padding:24px 30px;box-sizing:border-box;color:#1a1a2e;font-size:46px;font-weight:700;box-shadow:0 12px 30px rgba(15,27,61,.16);opacity:${S.P(2, 0.1, 0.3).toFixed(2)}"><div style="border-bottom:4px solid #c0392b;margin-bottom:14px">ভর্তির ফরম</div>উচ্চতা: .... মিটার .... সেমি</div>`;
  if (t >= S.A(3)) u += card('একই উচ্চতা, দুই রকম মাপ। কোনটা লিখবে, আর কেন?', S.P(3, 0.05, 0.2), 1, 140, 1250, 56);
  return { gl: true, svg: s, ui: u };
});
