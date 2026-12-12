/* ৩ক: চিত্র ৭.১ in motion: two masses m₁ and m₂, the distance d between their centres (blue), each pulled towards the other with F
   (pink) along the line joining them; the law in the book's words in three pieces, each lit as it is spoken. */
part('s03_p01', { scene: 3, label: '৩ক', first: true, title: "নিউটনের মহাকর্ষ সূত্র",
  screen: "চিত্র ৭.১ (ট্যাগ): দুটি সবুজ গোলক m₁ ও m₂ এসে বসে; কেন্দ্র থেকে কেন্দ্রে নীল তীর d; দুই গোলকের উপর একে অপরের দিকে গোলাপি F তীর, কেন্দ্র যোগ করা সরলরেখা হলুদ বিন্দুরেখা। নিচে নেভি প্যানেলে সূত্র তিন টুকরোয়: ভরের গুণফলের সমানুপাতিক (সবুজ), দূরত্বের বর্গের ব্যস্তানুপাতিক (নীল), কেন্দ্র সংযোজক সরলরেখা বরাবর (হলুদ)।" }, [
  { c: "এবার দুটি বস্তু দেখো। একটির ভর m₁, অন্যটির ভর m₂, তাদের কেন্দ্রের দূরত্ব d।" },
  { c: "দুটি বস্তু একে অপরকে F বলে টানে, তাদের কেন্দ্র যোগ করা সরলরেখা বরাবর।" },
  { c: "নিউটন বললেন, এই বল বস্তু দুটির ভরের গুণফলের সমানুপাতিক।" },
  { c: "আর তাদের দূরত্বের বর্গের ব্যস্তানুপাতিক। এটাই নিউটনের মহাকর্ষ সূত্র।" }
], function (t, S) {
  let s = bg2(), u = figTag('চিত্র ৭.১', 1);
  const x1 = 560 - 120 * (1 - ease(S.P(0, 0, 0.25))), x2 = 1360 + 120 * (1 - ease(S.P(0, 0, 0.25))), y = 400, o0 = S.P(0, 0, 0.2);
  s += mass2D(x1, y, 110, 'm₁', 'm', o0) + mass2D(x2, y, 80, 'm₂', 'm', o0);
  const od = S.P(0, 0.45, 0.6);
  s += `<g opacity="${od.toFixed(2)}"><line x1="${x1}" y1="${y + 160}" x2="${x2}" y2="${y + 160}" stroke="${GL('d')}" stroke-width="7"/><line x1="${x1}" y1="${y + 130}" x2="${x1}" y2="${y + 190}" stroke="${GL('d')}" stroke-width="6"/><line x1="${x2}" y1="${y + 130}" x2="${x2}" y2="${y + 190}" stroke="${GL('d')}" stroke-width="6"/></g>`;
  u += labK((x1 + x2) / 2, y + 160, 'd', 'b', od, 56);
  if (t >= S.A(1)) { const o = S.P(1, 0, 0.15);
    s += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${Y}" stroke-width="6" stroke-dasharray="10 14" opacity="${(o * 0.8).toFixed(2)}"/>`;
    s += farrow(x1 + 120, y - 0, x1 + 300, y, o) + farrow(x2 - 90, y, x2 - 270, y, o);
    u += labK(x1 + 230, y - 80, 'F', 'p', o, 56) + labK(x2 - 200, y - 80, 'F', 'p', o, 56); }
  if (t >= S.A(2)) { const b = k => t >= S.A(k + 1) ? 0.85 : 1;
    u += fpanel(200, 660, 1520, 280, S.P(2, 0, 0.1));
    u += `<div class="abs" style="left:240px;width:1440px;top:690px;color:#fff;font-weight:700;font-size:48px;line-height:1.55">` +
      `<span style="opacity:${(S.P(2, 0.05, 0.2) * b(2)).toFixed(2)}">মহাকর্ষ বল বস্তু দুটির ${cqG('ভরের গুণফলের', 'm')} সমানুপাতিক,</span><br>` +
      `<span style="opacity:${(t >= S.A(3) ? S.P(3, 0, 0.15) : 0).toFixed(2)}">${cqG('দূরত্বের বর্গের', 'd')} ব্যস্তানুপাতিক, আর বল ক্রিয়া করে ${cqG('কেন্দ্র সংযোজক সরলরেখা', 'G')} বরাবর।</span></div>`; }
  return { svg: s, ui: u };
});
