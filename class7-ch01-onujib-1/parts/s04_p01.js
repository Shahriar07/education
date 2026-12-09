/* ৪ক: the wrong belief played out: a "virus" drawn as a cell with wall, membrane, cytoplasm and nucleus; each part gets a red cross */
part('s04_p01', { scene: 4, label: '৪ক', first: true, title: "ভুল ধারণা: ভাইরাসও কি একটা কোষ?",
  screen: "প্রশ্ন-কার্ড। একটা কোষের ছবি আসে, লেবেল \"ভাইরাস?\"; তার চারটি অংশ নাম বলার সাথে লেবেল পায়: কোষপ্রাচীর, প্লাজমালেমা, সাইটোপ্লাজম, নিউক্লিয়াস। তারপর প্রতিটি অংশে একে একে লাল ক্রস।" }, [
  { c: "ভাইরাসও কি ব্যাকটেরিয়ার মতো ছোট্ট একটা কোষ?", d: 5.5 },
  { c: "অনেকে তাই ভাবে। ধরো, এই ছবিটা একটা কোষের: বাইরে কোষপ্রাচীর, তারপর প্লাজমালেমা, ভেতরে সাইটোপ্লাজম আর নিউক্লিয়াস।" },
  { c: "কিন্তু ভাইরাসে এগুলোর কোনোটাই নেই।" }
], function (t, S) {
  let s = defs71() + bg2(), u = '';
  u += card('ভাইরাসও কি একটা কোষ?', S.P(0, 0.05, 0.2), 1, 120, 900, 60);
  const cx = 860, cy = 600, R = 270, o = S.P(1, 0, 0.12);
  if (o > 0) { s += `<g opacity="${o.toFixed(2)}">${cellPic(cx, cy, R)}</g>`; u += labK(cx, cy - R * 0.84 - 60, 'ভাইরাস?', 'v', o, 50); }
  const L = [['কোষপ্রাচীর', cx + R * 0.86, cy - R * 0.55, 1470, 360], ['প্লাজমালেমা', cx + R * 0.98, cy - R * 0.13, 1470, 480], ['সাইটোপ্লাজম', cx + R * 0.55, cy + R * 0.05, 1470, 600], ['নিউক্লিয়াস', cx - R * 0.1, cy + R * 0.22, 1470, 720]];
  const xs = [0, 0, 0, 0];
  L.forEach(([n, ax, ay, lx, ly], i) => { const p = S.P(1, 0.32 + i * 0.15, 0.42 + i * 0.15); if (p <= 0) return;
    s += `<line x1="${F(ax)}" y1="${F(ay)}" x2="${F(lx - 140)}" y2="${F(ly)}" stroke="#55607a" stroke-width="5" opacity="${p.toFixed(2)}"/><circle cx="${F(ax)}" cy="${F(ay)}" r="9" fill="#55607a" opacity="${p.toFixed(2)}"/>`;
    u += labK(lx, ly, n, 'w', p, 46);
    xs[i] = S.P(2, 0.1 + i * 0.18, 0.25 + i * 0.18); s += xMark(lx + 190, ly, 0.85, xs[i]); });
  return { svg: s, ui: u };
});
