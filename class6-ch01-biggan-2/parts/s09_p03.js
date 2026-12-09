/* ৯গ: the puzzle for the next video, and the next-video card */
part('s09_p03', { scene: 9, label: '৯গ', last: true, title: "পরের ভিডিও", screen: "ধাঁধার কার্ড: একটা ইটের আয়তন কত? আর একটা এবড়োখেবড়ো পাথরের? তারপর পরের ভিডিও কার্ড।" }, [
  { c: "শেষে একটা ধাঁধা। একটা ইটের আয়তন কত? আর একটা এবড়োখেবড়ো পাথরের আয়তন মাপবে কীভাবে?", d: 9.0 },
  { c: "পরের ভিডিওতে জানব ক্ষেত্রফল, আয়তন আর তাপমাত্রার পরিমাপ।" }
], function (t, S) {
  let s = bg2(), u = '';
  if (t < S.A(1)) { u += card('একটা ইটের আয়তন কত?', S.P(0, 0.05, 0.2), 1, 250, 1000, 62) + card('এবড়োখেবড়ো পাথরের আয়তন মাপবে কীভাবে?', S.P(0, 0.45, 0.6), 1, 470, 1300, 58); }
  else u += `<div class="abs" style="left:0;width:1920px;top:300px;display:flex;justify-content:center;opacity:${S.P(1, 0.05, 0.2).toFixed(2)}"><div class="qcard" style="width:1300px;font-size:64px;transform:scale(${back(S.P(1, 0.05, 0.25)).toFixed(3)})"><span style="color:#145C54">পরের ভিডিও</span><br>ক্ষেত্রফল, আয়তন ও তাপমাত্রার পরিমাপ</div></div>`;
  return { svg: s, ui: u };
});
