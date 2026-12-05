/* ৪ক: the wrong belief, shown and then corrected with the same objects (02 teaching checks): the green layer on the ডোবা
   "takes food from others like ছত্রাক" (red cross); in fact it has chlorophyll and makes its own food in sunlight (green tick): শৈবাল.
   The sun rays are drawn along the world's sun direction (world3d.js: sun at (-22, 38, 30) from the target), so they agree with the shadows. */
part('s04_p01', { scene: 4, label: '৪ক', first: true, title: "ভুল ধারণা: সবুজ আস্তরণও কি ছত্রাক?",
  screen: "3D গ্রামের ডোবা: ক্যামেরা পাড় থেকে নেমে পানির ওপর সবুজ আস্তরণে জুম করে। ওপরে ধূসর কার্ড \"অনেকে ভাবে: ছত্রাকের মতো, অন্যের থেকে খাবার নেয়\", তার ওপর লাল ক্রস। তারপর সূর্যের দিক থেকে হলুদ রশ্মি আস্তরণে নামে (দৃশ্যের ছায়ার সাথে একই দিক); সবুজ ট্যাগ \"ক্লোরোফিল আছে\", \"নিজের খাবার নিজে তৈরি করে\", সবুজ টিক। টার্ম কার্ড শৈবাল / Algae।" }, [
  { c: "এবার গ্রামের ডোবায় চলো। পানির ওপর সবুজ আস্তরণ দেখেছ?" },
  { c: "অনেকে ভাবে, এটাও ছত্রাকের মতো, অন্যের থেকে খাবার নেয়।" },
  { c: "আসলে ঘটনা ঠিক উল্টো। এর দেহে আছে সবুজ ক্লোরোফিল।" },
  { c: "তাই রোদে এটা নিজের খাবার নিজেই তৈরি করে। এর নাম শৈবাল।" }
], function (t, S) {
  const Wd = CV71.pond(1.5, 2.2, 7.5), In = CV71.pond(2.4, 1.5, 6.2, -0.3);
  const cam = t < S.A(1) ? W3.mix(Wd, In, ease(S.P(0, 0.2, 0.9))) : In;
  const P = W3.frame({ cam, v71: { pond: true }, v72: { alg: 0.18 } });
  let u = '', s = '';
  if (t >= S.A(1)) { const o = S.P(1, 0, 0.15) * (t >= S.A(3) ? 1 - S.P(3, 0, 0.15) : 1);
    if (o > 0) u += `<div class="abs" style="left:360px;width:1200px;top:150px;opacity:${o.toFixed(2)}"><div style="background:rgba(60,66,84,.95);border:4px solid #8a90a0;border-radius:30px;padding:20px 34px 14px;color:#fff;font-size:50px;font-weight:600;text-align:center;line-height:1.35">অনেকে ভাবে: ছত্রাকের মতো,<br>অন্যের থেকে খাবার নেয়</div></div>`;
    if (t >= S.A(2)) s += xMark(1610, 210, 1.4, S.P(2, 0.05, 0.2) * (t >= S.A(3) ? 1 - S.P(3, 0, 0.15) : 1)); }
  if (t >= S.A(2)) u += labK(960, 790, 'ক্লোরোফিল আছে', 'alg', S.P(2, 0.45, 0.6), 50);
  if (t >= S.A(3)) {
    const sd = [-22, 38, 30], n = Math.hypot(...sd), k = ease(S.P(3, 0, 0.4));
    [[2.7, 0.9], [3.1, 1.2], [3.35, 0.85], [2.9, 1.45]].forEach(([x, z], i) => {
      const p = [M4.X + x, M4.WY + 0.02, z], q = [p[0] + 2.2 * sd[0] / n, p[1] + 2.2 * sd[1] / n, p[2] + 2.2 * sd[2] / n];
      const [ax, ay] = P(...q), [bx, by] = P(...p), cx = ax + (bx - ax) * k, cy = ay + (by - ay) * k;
      s += `<line x1="${F(ax)}" y1="${F(ay)}" x2="${F(cx)}" y2="${F(cy)}" stroke="#0f1b3d" stroke-width="12" opacity=".5" stroke-linecap="round"/><line x1="${F(ax)}" y1="${F(ay)}" x2="${F(cx)}" y2="${F(cy)}" stroke="${Y}" stroke-width="7" stroke-linecap="round"/>`; });
    u += labK(960, 200, 'নিজের খাবার নিজে তৈরি করে', 'alg', S.P(3, 0.3, 0.42), 50);
    s += tickMark(1450, 200, 1.3, S.P(3, 0.38, 0.5));
    u += termK('শৈবাল', 'Algae', S.P(3, 0.68, 0.85), 1, 960, 560);
  }
  return { gl: true, svg: s, ui: u };
});
