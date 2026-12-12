/* ৮ক: নিজে করো, the book's activity 1, part 1: the materials and how clear limewater is made; a safety note (rule 02) */
part('s08_p01', { scene: 8, label: '৮ক', first: true, title: "নিজে করো: চুনের পানি",
  screen: "টিল ব্যানার 'নিজে করো'। গ্রামের টেবিলে স্বচ্ছ গ্লাসে স্বচ্ছ চুনের পানি, একটা স্ট্র (সাদা-লাল), পাশ থেকে। বাঁয়ে প্যানেলে উপকরণ: স্বচ্ছ গ্লাস, স্ট্র, স্বচ্ছ চুনের পানি; ধাপ ১: পানের চুন পানিতে গুলে রাখো, থিতিয়ে গেলে উপরের স্বচ্ছ পানি নাও। লাল সতর্কতা: চুনের পানি খাবে না, স্ট্র দিয়ে টানবে না, শুধু ফুঁ দেবে; চোখে লাগলে পানি দিয়ে ধোবে।" }, [
  { c: "নিজে করো। লাগবে একটা স্বচ্ছ গ্লাস, একটা স্ট্র আর স্বচ্ছ চুনের পানি।" },
  { c: "পানের চুন পানিতে গুলে রেখে দাও। চুন থিতিয়ে গেলে উপরের স্বচ্ছ পানিটা নাও।" },
  { c: "সাবধান: চুনের পানি খাবে না, স্ট্র দিয়ে টানবে না, শুধু ফুঁ দেবে। চোখে লাগলে পানি দিয়ে ধোবে।" }
], function (t, S) {
  let s = '', u = '';
  W3.frame({ cam: CV853.lime(ease(S.P(0, 0, 1)) * 0.5), sun: [-6, 20, 14], v81: { vr: { tip: 0, fill: 0 } }, v853: { lime: { milky: 0, blow: 0, t } } });
  u += banner2('নিজে করো', S.P(0, 0, 0.15), 1, 120, '✎');
  u += panel(60, 220, 720, 340, 1);
  u += `<div class="abs" style="left:100px;top:255px;width:650px;color:#0f1b3d;font-weight:600;font-size:44px;line-height:1.5">` +
    `<div style="opacity:${S.P(0, 0.15, 0.3).toFixed(2)}"><b style="color:#145C54">উপকরণ:</b> স্বচ্ছ গ্লাস, স্ট্র, স্বচ্ছ চুনের পানি</div>` +
    `<div style="opacity:${(t >= S.A(1) ? S.P(1, 0, 0.15) : 0).toFixed(2)};margin-top:16px"><b style="color:#145C54">১</b> পানের চুন পানিতে গুলে রাখো</div>` +
    `<div style="opacity:${(t >= S.A(1) ? S.P(1, 0.45, 0.6) : 0).toFixed(2)}"><b style="color:#145C54">২</b> থিতিয়ে গেলে উপরের স্বচ্ছ পানি নাও</div></div>`;
  if (t >= S.A(2)) u += `<div class="abs" style="left:60px;top:800px;width:1800px;opacity:${S.P(2, 0, 0.12).toFixed(2)}"><div style="background:#FDE6E3;border:5px solid #F0705F;color:#9B2A1F;border-radius:28px;padding:16px 30px;font-weight:700;font-size:42px;line-height:1.35">⚠ সাবধান: চুনের পানি খাবে না, স্ট্র দিয়ে টানবে না, শুধু ফুঁ দেবে। চোখে লাগলে পানি দিয়ে ধোবে।</div></div>`;
  return { gl: true, svg: s, ui: u };
});
