/* ৪ক: the wrong belief played out first: only the Earth pulls the mango (one arrow, red cross); then the mango pulls the Earth with an
   equal force the other way (two equal arrows, green tick); the Earth is far heavier, so the mango moves, the Earth does not (Newton's
   third law is not named: the book only says the fruit also pulls the Earth). */
part('s04_p01', { scene: 4, label: '৪ক', first: true, title: "আম কি পৃথিবীকে টানে?",
  screen: "প্রশ্ন-কার্ড: আম কি পৃথিবীকে টানে? থামা। নিচে পৃথিবীর বড় বাঁক, উপরে আমের ছবি। 'অনেকে ভাবে: শুধু পৃথিবী আমকে টানে', আমের উপর একটা গোলাপি তীর নিচে, বড় লাল ক্রস। তারপর পৃথিবীর উপর সমান মাপের গোলাপি তীর উপরের দিকে, সবুজ টিক, লেবেল 'সমান বল, উল্টো দিকে'। শেষে 'পৃথিবীর ভর অনেক বেশি: আম নড়ে, পৃথিবী নড়ে না বললেই চলে'। 'স্কেল অনুযায়ী নয়'।" }, [
  { c: "একটা প্রশ্ন। আম কি পৃথিবীকে টানে?", d: 6 },
  { c: "অনেকে ভাবে, শুধু পৃথিবীই আমকে টানে, আম পৃথিবীকে টানে না।" },
  { c: "আসলে আমও পৃথিবীকে ঠিক সমান বলে টানে, উল্টো দিকে।" },
  { c: "পৃথিবীর ভর অনেক বেশি। তাই আম নিচে নামে, কিন্তু পৃথিবীর নড়া টেরই পাওয়া যায় না।" }
], function (t, S) {
  let s = space87(), u = '';
  if (t < S.A(1)) { u += card(`<div style="font-size:60px">আম কি পৃথিবীকে টানে?</div>`, S.P(0, 0, 0.1), 1, 330, 1100, 60); return { svg: s, ui: u }; }
  s += earth2D(960, 2200, 1400, -Math.PI / 2, 0, 0.3, 1, 'e4');
  const my = 300 + (t >= S.A(3) ? 120 * ease(S.P(3, 0.2, 0.8)) : 0);
  s += mango2D(960, my, 1.4);
  const L = 190;
  s += farrow(1040, my - 20, 1040, my - 20 + L, 1);
  u += labK(1250, my + 70, 'পৃথিবী টানে আমকে', 'p', 1, 44);
  if (t < S.A(2)) { u += labK(960, 170, 'অনেকে ভাবে: শুধু পৃথিবী টানে', 'w', S.P(1, 0, 0.12), 46); s += crossBig(700, 330, S.P(1, 0.55, 0.7)); }
  else { const o = S.P(2, 0, 0.15);
    s += farrow(880, 800 + 40, 880, 800 + 40 - L, o);
    u += labK(620, 780, 'আম টানে পৃথিবীকে', 'p', o, 44);
    u += labK(960, 170, 'সমান বল, উল্টো দিকে', 'p', S.P(2, 0.35, 0.5), 48);
    s += tickBig(1600, 330, S.P(2, 0.5, 0.65)); }
  if (t >= S.A(3)) u += labK(960, 600, `${cqG('পৃথিবীর ভর', 'm')} অনেক বেশি: আম নামে, পৃথিবীর নড়া টের পাই না`, 'w', S.P(3, 0.05, 0.2), 44);
  u += labK(1690, 130, 'স্কেল অনুযায়ী নয়', 'w', 1, 40);
  return { svg: s, ui: u };
});
