/* ৪ঘ: harm of শৈবাল: red rust on tea leaves; too much শৈবাল in a pond: the oxygen in the water falls (a meter, no numbers),
   water animals and fish may die (said, never drawn) */
part('s04_p04', { scene: 4, label: '৪ঘ', last: true, title: "শৈবালের অপকার",
  screen: "লম্বা টেবিলের শেষে সাদা পিরিচে চা-পাতা, পাতায় কমলা-লাল দাগ; ট্যাগ \"চা-পাতার রেড রাস্ট\"। প্রশ্ন-কার্ড। তারপর গ্রামের ডোবা ওপর থেকে: সবুজ শৈবাল ছড়িয়ে পুরো পানি ঢেকে ফেলে। ডানে মিটার \"পানিতে অক্সিজেন\": নীল দাগ নেমে যায় (সংখ্যা নেই)। লাল ট্যাগ \"জলজ প্রাণী ও মাছ মারা যেতে পারে\" (মাছ আঁকা নয়)।" }, [
  { c: "শৈবালের অপকারও আছে। এক ধরনের শৈবাল চা-পাতায় রেড রাস্ট রোগ ঘটায়।" },
  { c: "আর ডোবায় শৈবাল খুব বেশি বেড়ে গেলে কী হয়?", d: 7.5 },
  { c: "পানিতে অক্সিজেন কমে যায়।" },
  { c: "তখন জলজ প্রাণী আর মাছ অক্সিজেনের অভাবে মারা যেতে পারে।" }
], function (t, S) {
  let u = '', s = '';
  if (t < S.A(1)) {
    W3.frame({ cam: W3.mix(CV72.tAt(NX.tea, 0.7, 0.45, 36), CV72.tAt(NX.tea, 0.3, 0.3, 30), ease(S.P(0, 0, 0.5))), v72: { tab: { rise: 1 } } });
    u += labK(960, 230, 'চা-পাতার রেড রাস্ট', 'alg', S.P(0, 0.55, 0.7), 52);
  } else {
    const alg = 0.18 + 0.82 * ease(S.P(1, 0.25, 1));
    W3.frame({ cam: W3.mix(CV71.pond(0, 3.5, 7.0, -0.3), CV71.pond(0, 5.0, 5.5, -0.3), ease(S.P(1, 0, 1))), v71: { pond: true }, v72: { alg } });
    if (t < S.A(2)) u += card('শৈবাল খুব বেশি বেড়ে গেলে?', S.P(1, 0.1, 0.25), 1, 150, 1000, 60);
    if (t >= S.A(2)) { const o = S.P(2, 0, 0.2), lv = 0.85 - 0.6 * ease(S.P(2, 0.15, 0.9));
      s += `<g opacity="${o.toFixed(2)}"><rect x="1560" y="250" width="260" height="600" rx="30" fill="#0f1b3d" fill-opacity=".94" stroke="#33488c" stroke-width="4"/><rect x="1640" y="${F(330 + 400 * (1 - lv))}" width="100" height="${F(400 * lv)}" rx="14" fill="${k1('amo')}"/><rect x="1640" y="330" width="100" height="400" rx="14" fill="none" stroke="#fff" stroke-width="5"/></g>`;
      u += `<div class="abs" style="left:1560px;top:745px;width:260px;text-align:center;color:#fff;font-weight:700;font-size:40px;line-height:1.2;opacity:${o.toFixed(2)}">পানিতে<br>অক্সিজেন</div>`;
      u += `<div class="abs" style="left:1560px;top:262px;width:260px;text-align:center;font-size:60px;color:#FF6B5E;opacity:${S.P(2, 0.6, 0.8).toFixed(2)}">▼</div>`; }
    if (t >= S.A(3)) u += labK(820, 230, 'জলজ প্রাণী ও মাছ মারা যেতে পারে', 'r', S.P(3, 0.45, 0.6), 50);
  }
  return { gl: true, svg: s, ui: u };
});
