/* ৫গ: g has no m in it: a small stone and a big stone let go together 1.5 m above the floor land together (t = √(2h/g) = 0.55 s,
   slowed down). No hands: the stones appear in the air. */
part('s05_p03', { scene: 5, label: '৫গ', last: true, title: "ভর নয়, g একই",
  screen: "পাশে নেভি প্যানেলে g = GM/d², লেবেল 'এখানে m নেই'। পড়ার ঘর, টেবিলের পাশে মেঝে থেকে ১.৫ মি উঁচুতে একটা ছোট আর একটা বড় পাথর শূন্যে স্থির; একসাথে ছাড়া হয়, ধীরগতিতে একসাথে নামে, একসাথে মেঝেতে পড়ে (০.৫৫ সে)। লেবেল 'একসাথে পৌঁছায়'।" }, [
  { c: "এর মানে কী? g-এর সূত্রে বস্তুর ভর m নেই।" },
  { c: "তাই ছোট পাথর আর বড় পাথর, দুটোরই g একই।" },
  { c: "একই উচ্চতা থেকে একসাথে ছাড়লে দুটো একসাথে পড়ে, একসাথে মেঝেতে পৌঁছায়।" }
], function (t, S) {
  let s = '', u = '';
  const td = t < S.A(2) ? -1 : 0.495 * S.P(2, 0.1, 0.6);
  const cam = CV87.tbl([0.2, 0.8, 1.5], [0.2, 0.8, 0.25], 60);
  const P = W3.frame({ cam, v87: { tbl: { show: 'drop', drop: { t: td, two: true } } } });
  u += fpanel(80, 170, 560, 200, 1) + fline(80, 560, 210, [[cqG('g', 'g'), 1], ['&nbsp;=&nbsp;', 1], [cqG('G', 'G'), 1], [frac(cqG('M', 'm'), cqG('d²', 'd'), 62), 1]], 1, 68);
  u += labK(360, 420, 'এখানে m নেই', 'g', S.P(0, 0.4, 0.55), 46);
  const H = 1.2, X = Q87.TBL + 0.2;
  const y1 = td < 0 ? H : Math.max(0.012, H - 4.9 * td * td);
  const [ax, ay] = P(X - 0.15, y1, 0.25), [bx, by] = P(X + 0.15, td < 0 ? H : Math.max(0.04, H - 4.9 * td * td), 0.25);
  if (t >= S.A(1)) { u += labK(ax - 170, ay, 'ছোট পাথর', 'g', S.P(1, 0, 0.12), 42) + labK(bx + 190, by, 'বড় পাথর', 'g', S.P(1, 0.1, 0.22), 42); }
  if (t >= S.A(2)) u += labK(960, 200, 'একসাথে পৌঁছায়', 'r', S.P(2, 0.6, 0.72), 48) + labK(1500, 330, 'ধীরগতিতে', 'w', 1, 40);
  return { gl: true, svg: s, ui: u };
});
