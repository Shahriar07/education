/* ৭ঘ: around us, the question. An ambulance (a white microbus) behind a car, "AMBULANCE" written backwards on its front.
   Question, pause; then the car's wing mirror (the driver's side): the view back along the road is rendered from the mirror's place
   and flipped left to right (what a plane mirror does), so the backwards writing reads the right way. Tag: পার্শ্ব পরিবর্তন. */
let MIRV = { t: -1, url: '' };
part('s07_p04', { scene: 7, label: '৭ঘ', last: true, title: "চারপাশে: অ্যাম্বুলেন্সের উল্টো লেখা",
  screen: "3D রাস্তা: সামনে একটা লাল গাড়ি, পেছনে সাদা মাইক্রোবাসের অ্যাম্বুলেন্স, সামনে লাল দাগ আর উল্টো করে লেখা AMBULANCE। প্রশ্ন-কার্ড, বিরতি। তারপর ওপরে গাড়ির পাশের আয়নায় দেখা ছবি: সেখানে অ্যাম্বুলেন্সের লেখা সোজা পড়া যায়। ট্যাগ: পার্শ্ব পরিবর্তন।" }, [
  { c: "একটা প্রশ্ন। অ্যাম্বুলেন্সের সামনে AMBULANCE লেখাটা উল্টো করে লেখা থাকে কেন? ভাবো।", d: 7.8 },
  { c: "সামনের গাড়ির চালক পেছনের গাড়িকে দেখেন আয়নায়।" },
  { c: "আয়নায় পার্শ্ব পরিবর্তন হয়, তাই উল্টো লেখাটা সেখানে সোজা পড়া যায়। চালক সাথে সাথে পথ ছেড়ে দেন।", d: 8.0 }
], function (t, S) {
  let s = '', u = aroundTag('পার্শ্ব পরিবর্তন', S.P(2, 0.2, 0.35));
  /* the mirror's view: rendered first (only once the mirror is on screen), copied into a small picture */
  const mOn = S.P(1, 0.1, 0.3);
  if (mOn > 0) {
    W3.frame({ cam: C9G.mirror(), t, am: {} });
    const src = document.getElementById('gl'), cv = MIRV.cv || (MIRV.cv = document.createElement('canvas')); cv.width = 720; cv.height = 300;
    cv.getContext('2d').drawImage(src, 0, 140, 1920, 800, 0, 0, 720, 300);
    MIRV.url = cv.toDataURL('image/jpeg', 0.85);
  }
  const P = W3.frame({ cam: C9G.road(), t, am: {} });
  { const [x, y] = P(AM.X + AM.AMB_X, 2.6, AM.Z); u += lab(x, y - 40, 'অ্যাম্বুলেন্স', 'name', S.P(0, 0.05, 0.2)); }
  { const [x, y] = P(AM.X + AM.CAR_X, 1.8, AM.Z); u += lab(x, y - 40, 'সামনের গাড়ি', 'name', S.P(0, 0.1, 0.25)); }
  if (t < S.A(1)) u += card('AMBULANCE লেখাটা উল্টো কেন?', S.P(0, 0.05, 0.25), 1 - S.P(0, 0.9, 1), 640, 1100, 62);
  if (mOn > 0) {   /* the rear-view mirror: a rounded dark frame; the picture flipped left to right */
    u += `<div class="abs" style="left:560px;top:170px;width:800px;height:330px;opacity:${mOn.toFixed(2)};transform:scale(${back(mOn).toFixed(3)});transform-origin:50% 0">
      <div style="position:absolute;left:0;top:0;width:800px;height:330px;border-radius:70px;background:#1d1f22;box-shadow:0 12px 0 rgba(0,0,0,.3)"></div>
      <img src="${MIRV.url}" style="position:absolute;left:40px;top:15px;width:720px;height:300px;border-radius:56px;transform:scaleX(-1)">
      <div style="position:absolute;left:40px;top:15px;width:720px;height:300px;border-radius:56px;background:linear-gradient(115deg,rgba(255,255,255,.18) 0%,rgba(255,255,255,0) 35%)"></div></div>`;
    u += `<div class="abs" style="left:560px;width:800px;top:520px;text-align:center;opacity:${mOn.toFixed(2)}"><span class="lab name" style="transform:none">গাড়ির পাশের আয়না</span></div>`;
  }
  return { gl: true, svg: s, ui: u };
});
