/* ২ক: the life cycle: five stages on a studio table, lit one by one as named; then the term card সমন্বয় */
part('s02_p01', { scene: 2, label: '২ক', first: true, title: "জীবনচক্রের পর্যায়",
  screen: "স্টুডিওর কাঠের টেবিলে একটা বৃত্তে পাঁচটি জিনিস: অঙ্কুরিত ছোলা (সাদা পিরিচে), ফুটতে থাকা জবার কুঁড়ি (ছোট ফুলদানিতে), কচি সবুজ আম, হলুদ পুরোনো পাতা, শুকনো বীজ। ক্যামেরা বৃত্তের চারপাশে ঘোরে। নাম বলার সময় প্রতিটির নিচে হলুদ বলয় জ্বলে আর লেবেল আসে; বৃত্তের চারপাশে চক্রের তীর। শেষে টার্ম কার্ড সমন্বয় / Coordination।" }, [
  { c: "বীজ থেকে চারা হয়, তারপর ফুল, ফল। একসময় পাতা হলুদ হয়, আবার বীজ। কে ঠিক করে কখন কোনটা হবে?", d: 11 },
  { c: "অঙ্কুরোদগম, পুষ্পায়ন, ফল সৃষ্টি, বার্ধক্য আর সুপ্তাবস্থা, এগুলো উদ্ভিদের জীবনচক্রের পর্যায়।" },
  { c: "প্রতিটি পর্যায় আসে নিয়ম মেনে, ঠিক সময়ে। একটা কাজ আরেকটাকে বাধা দেয় না।" },
  { c: "উদ্ভিদের সব কাজ এভাবে নিয়ম আর শৃঙ্খলায় চলে। এর জন্য দরকার সমন্বয়।" }
], function (t, S) {
  const NM = ['অঙ্কুরোদগম', 'পুষ্পায়ন', 'ফল সৃষ্টি', 'বার্ধক্য', 'সুপ্তাবস্থা'];
  const glow = NM.map((_, i) => t >= S.A(1) ? S.P(1, 0.12 + 0.15 * i, 0.22 + 0.15 * i) : 0);
  const a = -0.5 + 1.0 * ease(cl(t / (S.A(3) + 2)));
  const cam = CV85B.stuOrbit(a, 0.95, 1.2, 34, 0.72);
  const P = W3.frame({ cam, v85b: { stu: { lc: { glow, open: 0.35 + 0.5 * ease(cl(t / 14)) } } } });
  let s = '', u = '';
  /* the cycle arrows: an arc round the ring, through the items in order */
  const ring = (k0, k1) => { const c = new THREE.CatmullRomCurve3(V85B.lcPos.map(([x, z]) => { const r = Math.hypot(x, z), f = (r + 0.11) / r; return new THREE.Vector3(Q85B.STU + x * f, 0.765, z * f); }), true), pts = [];
    for (let k = k0; k <= k1; k += 0.01) { const p = c.getPointAt(k); pts.push([p.x, p.y, p.z]); } return pts; };
  const ca = t >= S.A(2) ? S.P(2, 0.05, 0.6) : 0;
  if (ca > 0) s += path3(P, ring(0, 0.95 * ca), '#E9B12E', 7, '', 0.9);
  V85B.lcPos.forEach(([x, z], i) => { const [lx, ly] = P(Q85B.STU + x, 0.83, z); u += labK(lx, ly - 30, NM[i], 'y', glow[i], 42); });
  if (t >= S.A(3)) u += termK('সমন্বয়', 'Coordination', S.P(3, 0.5, 0.65), 1, 960, 300);
  return { gl: true, svg: s, ui: u };
});
