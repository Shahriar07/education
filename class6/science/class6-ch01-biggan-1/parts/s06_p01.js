/* ৬ক: we often guess */
part('s06_p01', { scene: 6, label: '৬ক', first: true, title: "আন্দাজে বলা",
  screen: "পড়ার ঘরে টেবিল আর দেয়ালঘড়ি। দুটি প্রশ্ন-কার্ড: টেবিল কত লম্বা? কখন রওনা দেবে? তারপর 'আন্দাজ' কার্ড।" }, [
  { c: "তোমার পড়ার টেবিলটা কত লম্বা? স্কুলে কখন রওনা দেবে?", d: 5.5 },
  { c: "এসব প্রশ্নের উত্তর আমরা প্রায়ই আন্দাজে বলি।" }
], function (t, S) {
  W3.frame({ cam: W3.roomWide(), room: { sec: 1250 + t } });
  let u = card('টেবিল কত লম্বা?', S.P(0, 0.05, 0.2), 1, 150, 800, 56) + card('স্কুলে কখন রওনা দেবে?', S.P(0, 0.4, 0.55), 1, 320, 900, 56);
  if (t >= S.A(1)) u += `<div class="abs" style="left:0;width:1920px;top:500px;display:flex;justify-content:center;opacity:${S.P(1, 0.3, 0.45).toFixed(2)}"><span class="lab move" style="transform:none;font-size:56px;padding:20px 36px 14px">আন্দাজ: "এই প্রায় এক হাত", "এই একটু পরে"</span></div>`;
  return { gl: true, ui: u };
});
