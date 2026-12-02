/* ৮ক: নিজে করো: make a sundial (চিত্র ১.৩): materials, steps, safety */
part('s08_p01', { scene: 8, label: '৮ক', first: true, title: "নিজে করো: সূর্যঘড়ি",
  screen: "ব্যানার নিজে করো। উঠোনে খাড়া লাঠি, সকাল ৮টার ছায়া; বাঁয়ে উপকরণের সাদা প্যানেল; সতর্কতার হলুদ কার্ড। নীরব ট্যাগ চিত্র ১.৩।" }, [
  { c: "নিজে করো। লাগবে একটা সোজা লাঠি, কয়েকটা ছোট পাথর আর একটা ঘড়ি।" },
  { c: "রোদে উঠোনে লাঠিটা খাড়া করে পোঁতো। ছায়ার মাথায় একটা পাথর রাখো, আর ঘড়ি দেখে সময়টা লিখে রাখো।" },
  { c: "সাবধান, সূর্যের দিকে কখনো সরাসরি তাকাবে না।" }
], function (t, S) {
  const sn = sunAt(8), P = W3.frame({ cam: { pos: [ST1.X + 0.2, 2.3, ST1.Z + 4.0], look: [ST1.X + 0.2, 0.15, ST1.Z - 0.4], fov: 42 }, stick: true, sun: sn.sun });
  let s = '', u = banner2('নিজে করো', S.P(0, 0, 0.1), t < S.A(1) ? 1 : 0, 110) + figTag('চিত্র ১.৩: সূর্যঘড়ি', t >= S.A(1) ? 1 : 0);
  if (t < S.A(1)) u += `<div class="abs" style="left:60px;top:260px;width:600px;background:#fff;border:3px solid #e6dcc6;border-radius:30px;padding:24px 30px;box-sizing:border-box;color:#0f1b3d;font-size:46px;font-weight:700;line-height:1.55;box-shadow:0 12px 30px rgba(15,27,61,.12);opacity:${S.P(0, 0.15, 0.3).toFixed(2)}"><span style="color:#145C54">উপকরণ</span><br>• একটা সোজা লাঠি<br>• কয়েকটা ছোট পাথর<br>• একটা ঘড়ি</div>`;
  if (t >= S.A(1)) { const [x, y] = P(...sn.tip); s += dot3(P, [sn.tip[0], 0.01, sn.tip[2]], K2C.y.b, 14, S.P(1, 0.5, 0.65)); u += labK(x, y + 60, 'সকাল ৮টা', 'b', S.P(1, 0.7, 0.85)); }
  if (t >= S.A(2)) u += `<div class="abs" style="left:0;width:1920px;top:180px;display:flex;justify-content:center;opacity:${S.P(2, 0.05, 0.2).toFixed(2)}">${chip2('⚠ সূর্যের দিকে সরাসরি তাকাবে না', 'y', 54)}</div>`;
  return { gl: true, svg: s, ui: u };
});
