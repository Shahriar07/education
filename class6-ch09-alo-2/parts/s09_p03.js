/* ৯গ: the puzzle for the next video (chapter 10, motion): from a seat on a moving bus the lamp posts seem to run backwards.
   The bus moves at a steady 5 m/s (ROAD.V_BUS, world3d.js); the camera is your eyes at the seat (W3.seat). Then the
   "next video" card. */
part('s09_p03', { scene: 9, label: '৯গ', last: true, title: "ধাঁধা ও পরের ভিডিও",
  screen: "3D চলন্ত বাসের ভেতর, তোমার সিট থেকে জানালা দিয়ে রাস্তা; ল্যাম্পপোস্টগুলো পেছনে সরে যায়। প্রশ্ন-কার্ড: \"আসলে কে চলছে?\" তারপর \"পরের ভিডিও\" কার্ড: অধ্যায় ১০, গতি।" }, [
  { c: "যাওয়ার আগে একটা ধাঁধা। চলন্ত বাসে বসে জানালা দিয়ে দেখো, রাস্তার ল্যাম্পপোস্টগুলো পেছনে ছুটছে।", d: 8.0 },
  { c: "আসলে কে চলছে, বাস না ল্যাম্পপোস্ট?" },
  { c: "জানব পরের ভিডিওতে: অধ্যায় ১০, গতি।" },
  { d: 1.0 }
], function (t, S) {
  const busX = -20 + ROAD.V_BUS * t;
  const P = W3.frame({ cam: W3.seat(busX), t, busX });
  let s = '', u = whoTag('তুমি, বাসের সিটে', S.P(0, 0.1, 0.3));
  /* each lamp post seen through the window: an arrow for how far it moves (backwards) in half a second */
  const ba = backArrows(P, busX - 30, busX + 30, ROAD.V_BUS, S.P(0, 0.3, 0.45) * (1 - S.P(2, 0, 0.15)), 'পেছনে সরছে'); s += ba.svg; u += ba.ui;
  if (t >= S.A(1)) u += card('আসলে কে চলছে?', S.P(1, 0.05, 0.25), 1 - S.P(2, 0, 0.15), 330, 800, 90);
  if (t >= S.A(2)) u += `<div class="abs" style="left:0;width:1920px;top:300px;display:flex;justify-content:center;opacity:${S.P(2, 0.05, 0.25).toFixed(2)}"><div class="qcard" style="width:1200px;font-size:60px;transform:scale(${back(S.P(2, 0.05, 0.3)).toFixed(3)})"><span style="font-size:44px;color:#5b6b8c">পরের ভিডিও</span><br>অধ্যায় ১০: গতি</div></div>`;
  return { gl: true, svg: s, ui: u };
});
