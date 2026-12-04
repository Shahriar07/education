/* ৭খ: a question the student answers: how many cc in a 1 litre bottle? Pause, then 1000 cc */
part('s07_p02', { scene: 7, label: '৭খ', last: true, title: "তুমি বলো",
  screen: "পেছনে ১ লিটারের বোতল, ক্যামেরা ধীরে জুম ইন। প্রশ্ন-কার্ড: ১ লিটারের বোতলে কত সিসি পানি ধরে? থামা। তারপর বেগুনি উত্তর: ১০০০ সিসি; সবুজ টিক।" }, [
  { c: "এবার তুমি বলো: এক লিটারের বোতলে কত সিসি পানি ধরে?", d: 7.5 },
  { c: "এক হাজার সিসি।" }
], function (t, S) {
  const k = ease(t / S.dur);
  W3.frame({ cam: W3.mix(CV3.orbit(0.36, -0.05, 0.5, 0.6, 0.2, 0.12, 34), CV3.orbit(0.36, -0.05, 0.3, 0.42, 0.16, 0.12, 34), k), v3: { bench: { bottle: { x: 0.36, z: -0.05 } } } });
  let u = card('১ লিটারের বোতলে কত সিসি পানি ধরে?', S.P(0, 0.05, 0.2), 1, 150, 1300, 62), s = '';
  if (t >= S.A(1)) { u += `<div class="abs" style="left:0;width:1920px;top:360px;text-align:center;opacity:${S.P(1, 0.05, 0.25).toFixed(2)}">${chipQ('১০০০ সিসি', Q3.vol, 80)}</div>`; s += tick(1260, 420, 34, S.P(1, 0.35, 0.55)); }
  return { gl: true, svg: s, ui: u };
});
