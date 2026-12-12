/* ৫ঙ: a spacecraft in a circular orbit round the Earth (2D: the craft moves on its circle, its velocity along the circle, its
   acceleration g towards the centre; not to scale). Inside the cabin (3D): a floating ball of water, a glass upside down whose water
   stays in it, the spring balance at 0. Everything falls with the same acceleration. */
part('s05_p05', { scene: 5, label: '৫ঙ', title: "মহাশূন্যযানে",
  screen: "কালো আকাশে পৃথিবী (দিনের দিক সূর্যের দিকে); একটা ছোট মহাশূন্যযান বৃত্তাকার পথে ঘোরে, বেগের তীর (বেগুনি) পথ বরাবর, লাল তীর 'g' পৃথিবীর কেন্দ্রের দিকে; 'স্কেল অনুযায়ী নয়'। তারপর যানের ভেতরে 3D: পানির গোলা ভাসছে, উল্টানো গ্লাসের পানি পড়ছে না, জানালায় পৃথিবী; ক্যামেরা নিক্তিতে এগোয়, কাঁটা ০। মানুষ আঁকা নেই।" }, [
  { c: "একটা মহাশূন্যযান পৃথিবীকে বৃত্তাকার পথে ঘুরছে। আসলে সে সবসময় পৃথিবীর দিকে পড়ছে।" },
  { c: "যানের ভেতরে দেখো। পানির একটা গোলা ভাসছে। উল্টানো গ্লাস থেকেও পানি পড়ছে না।" },
  { c: "নিক্তিতে বাটখারা ঝোলালে কাঁটা থাকে শূন্যে।" },
  { c: "কারণ যান আর তার ভেতরের সবকিছু একই ত্বরণে পড়ছে, পড়ন্ত লিফটের মতো।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(1)) { s = `<rect width="1920" height="1080" fill="#02030a"/>` + earth2D(960, 560, 220, Math.PI, 0, t * 0.3, 1, 'o5');
    const R = 360, a = -Math.PI / 2 + t * 0.5, x = 960 + R * Math.cos(a), y = 560 + R * Math.sin(a);
    s += `<circle cx="960" cy="560" r="${R}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 12" opacity=".6"/>`;
    s += `<g transform="translate(${F(x)} ${F(y)}) rotate(${F(a * 180 / Math.PI + 90)})"><rect x="-34" y="-16" width="68" height="32" rx="12" fill="#dfe3e7"/><rect x="-90" y="-8" width="50" height="16" fill="#2e5fa8"/><rect x="40" y="-8" width="50" height="16" fill="#2e5fa8"/></g>`;
    s += arrow2(x, y, x - 150 * Math.sin(a), y + 150 * Math.cos(a), 1, GCl('v')) + arrow2(x, y, x - 130 * Math.cos(a), y - 130 * Math.sin(a), 1, GCl('g'));
    u += labK(x - 150 * Math.sin(a) + 80, y + 150 * Math.cos(a) - 40, 'বেগ', 'v', 1, 42) + labK(x - 130 * Math.cos(a), y - 130 * Math.sin(a) + 60, 'g', 'r', 1, 42);
    u += labK(1690, 130, 'স্কেল অনুযায়ী নয়', 'w', 1, 40);
    return { svg: s, ui: u }; }
  const k = t < S.A(2) ? 0 : ease(S.P(2, 0, 0.4));
  const cam = W3.mix(CV87.cab([-0.3, 1.7, 1.2], [0.3, 1.6, -1.2], 60), CV87.cab([0.85, 2.35, 0.25], [0.9, 2.3, -0.6], 40), k);
  const P = W3.frame({ cam, v87: { cab: { t } } });
  if (t < S.A(2)) { const wb = new THREE.Vector3(); V87.wball.getWorldPosition(wb); const [bx, by] = P(wb.x, wb.y, wb.z); u += labK(bx, by + 110, 'পানির গোলা', 'b', S.P(1, 0.1, 0.25), 44);
    const gw = new THREE.Vector3(); V87.glass.getWorldPosition(gw); const [gx, gy] = P(gw.x, gw.y, gw.z); u += labK(Math.max(260, gx), gy + 120, 'উল্টানো গ্লাস', 'b', S.P(1, 0.5, 0.65), 44); }
  else u += labK(1450, 300, 'কাঁটা: ০ N', 'p', S.P(2, 0.45, 0.6), 48);
  if (t >= S.A(3)) u += labK(960, 900, 'সবকিছু একই ত্বরণে পড়ছে', 'v', S.P(3, 0.1, 0.25), 46);
  return { gl: true, svg: s, ui: u };
});
