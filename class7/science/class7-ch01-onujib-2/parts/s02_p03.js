/* ২গ: where ছত্রাক grows: a pan left to right along the table (stale rice, rotten orange, wet bread, leather wallet, dung cake);
   all dead things or organic matter: মৃতভোজী. */
part('s02_p03', { scene: 2, label: '২গ', last: true, title: "কোথায় জন্মায়: মৃতভোজী",
  screen: "3D লম্বা টেবিল: ক্যামেরা বাঁ থেকে ডানে চলে, প্রতিটি জিনিসে ছত্রাকের সাদা-সবুজ আস্তরণ, নাম আসে যখন বলা হয়: বাসি ভাত, পচা কমলা, ভেজা রুটি, পুরোনো চামড়ার মানিব্যাগ, গোবরের ঘুঁটে। তারপর ক্যামেরা পিছিয়ে পাঁচটি একসাথে; হালকা লাল ট্যাগ \"মরা জিনিস / জৈব পদার্থ\"। টার্ম কার্ড মৃতভোজী / Saprophyte।" }, [
  { c: "তাহলে ছত্রাক খাবার পায় কোথায়? দেখো, এটা কোথায় জন্মায়।", d: 7.5 },
  { c: "বাসি ভাত, পচা ফল, ভেজা রুটি, পুরোনো চামড়া, গোবরের ঘুঁটে।" },
  { c: "এগুলো সবই মরা জিনিস বা জৈব পদার্থ।" },
  { c: "এমন জিনিস থেকে যারা খাবার নেয়, তারা মৃতভোজী।" }
], function (t, S) {
  const IT = [['rice', 'বাসি ভাত'], ['orange', 'পচা ফল'], ['bread', 'ভেজা রুটি'], ['wallet', 'পুরোনো চামড়া'], ['dung', 'গোবরের ঘুঁটে']];
  const W = CV72.tWide(-2.25, 1.15, 0.6, 42);
  let cam;
  if (t < S.A(1)) cam = W3.mix(CV72.tWide(-2.25, 1.6, 0.9, 46), W, ease(S.P(0, 0, 0.7)));
  else if (t < S.A(2)) { const v = S.P(1, 0, 0.95) * (IT.length - 1), i = Math.min(IT.length - 2, Math.floor(v)), f = ease(v - i);
    const A = CV72.tAt(NX[IT[i][0]], 0.5, 0.26, 34), B = CV72.tAt(NX[IT[i + 1][0]], 0.5, 0.26, 34), k = ease(S.P(1, 0, 0.08));
    cam = W3.mix(W3.mix(W, A, k), B, f * k); }
  else cam = W3.mix(CV72.tAt(NX.dung, 0.5, 0.26, 34), W, ease(S.P(2, 0, 0.5)));
  const P = W3.frame({ cam, v72: { tab: { rise: 0 } } });
  let u = '';
  IT.forEach(([k, n], i) => { const o = t >= S.A(2) ? 1 : t < S.A(1) ? 0 : S.P(1, i * 0.19, i * 0.19 + 0.06); if (o <= 0) return;
    const [x, y] = P(...CV72.tP(NX[k], 0.07)); u += labK(x, y - 70, n, 'w', o, t >= S.A(2) ? 40 : 46); });
  if (t >= S.A(2)) u += labK(960, 300, 'মরা জিনিস / জৈব পদার্থ', 'fun', S.P(2, 0.45, 0.6), 50);
  if (t >= S.A(3)) u += termK('মৃতভোজী', 'Saprophyte', S.P(3, 0.55, 0.75), 1, 960, 790);
  return { gl: true, ui: u };
});
