/* ৯গ: the puzzle for the next video: iron filings and sulfur on a paper; the magnet passing above pulls the iron out; after heating
   the grey lump is not pulled. Then the next-video card. */
part('s09_p03', { scene: 9, label: '৯গ', last: true, title: "পরের ভিডিও",
  screen: "স্কুলের ল্যাব বেঞ্চ: কাগজে ধূসর লোহার গুঁড়া আর হলুদ সালফারের মিশ্রণ; উপর দিয়ে লাল চুম্বক সরে যায়, লোহার গুঁড়া চুম্বকের তলায় লেগে উঠে আসে (হাত নেই)। তারপর কাগজে গরম করার পরের ধূসর-কালো দলা; চুম্বক উপর দিয়ে যায়, কিছুই ওঠে না। প্রশ্ন-কার্ড: গরম করার পর চুম্বক আর টানে না কেন? তারপর 'পরের ভিডিও' কার্ড: সংযোজন, দহন, প্রতিস্থাপন ও বিযোজন বিক্রিয়া।" }, [
  { c: "একটা ধাঁধা। লোহার গুঁড়া আর সালফার মেশালে চুম্বক লোহাকে টেনে আলাদা করে ফেলে।" },
  { c: "কিন্তু মিশ্রণটা গরম করার পর চুম্বক আর টানে না। কেন?", d: 7 },
  { c: "পরের ভিডিওতে জানব: সংযোজন, দহন, প্রতিস্থাপন ও বিযোজন বিক্রিয়া।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(2)) {
    const first = t < S.A(1), mv = first ? S.P(0, 0.3, 0.9) : S.P(1, 0.05, 0.6);
    const lab = { show: first ? ['paper', 'magnet'] : ['paper', 'magnet', 'fes'], magX: -0.12 + 0.24 * mv, magY: 0.03, pulled: first && mv > 0.45, fesOnPaper: !first, fesX: 0 };
    const P = W3.frame({ cam: CV88.lab([-0.4, 1.17, 0.42], [-0.4, 0.93, 0.05], 34), v88: { lab } });
    if (first) { const r = tag3(P, [Q88.LAB - 0.42, 0.905, 0.05], -260, -170, 'লোহা + সালফার', 'w', S.P(0, 0.05, 0.2), 44); s += r.s; u += r.u; }
    else { const r = tag3(P, [Q88.LAB - 0.4, 0.915, 0.05], -260, -170, 'গরম করার পর', 'w', S.P(1, 0, 0.15), 44); s += r.s; u += r.u;
      u += card(`<div style="font-size:54px">গরম করার পর চুম্বক আর টানে না কেন?</div>`, S.P(1, 0.55, 0.7), 1, 760, 1200, 54); }
    return { gl: true, svg: s, ui: u };
  }
  s = bg2(); u += nextCardN(460, 360, 1000, 'সংযোজন, দহন, প্রতিস্থাপন ও বিযোজন বিক্রিয়া', S.P(2, 0.05, 0.2));
  return { svg: s, ui: u };
});
