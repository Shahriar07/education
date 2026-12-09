/* ৪গ: which unit for which length: cloth (m), pencil (cm), coin (mm), Dhaka to Sylhet (km) */
part('s04_p03', { scene: 4, label: '৪গ', last: true, title: "কোন দৈর্ঘ্য কোন এককে",
  screen: "চারটি দ্রুত দৃশ্য, প্রতিটিতে সবুজ একক-লেবেল: কাপড়ের ওপর দর্জির ফিতা (মিটার), কাগজের ওপর পেনসিল ও রুলার (সেন্টিমিটার), মুদ্রার স্তূপ (মিলিমিটার), মহাসড়কের কিলোমিটার ফলক 'সিলেট' (কিলোমিটার)।" }, [
  { c: "কাপড়, টেবিল বা ঘর মাপি মিটারে।" },
  { c: "পেনসিল মাপি সেন্টিমিটারে।" },
  { c: "মুদ্রার পুরুত্ব মিলিমিটারে।" },
  { c: "আর ঢাকা থেকে সিলেটের দূরত্ব কিলোমিটারে।" }
], function (t, S) {
  const tag = (w, p) => `<div class="abs" style="left:0;width:1920px;top:170px;display:flex;justify-content:center;opacity:${cl(p).toFixed(2)}">${chip2(w, 'g', 66)}</div>`;
  if (t < S.A(1)) { W3.frame({ cam: { pos: [K1.X + 0.06, K1.TY + 0.5, K1.Z + 0.55], look: [K1.X + 0.06, K1.TY, K1.Z + 0.02], fov: 40 }, k1: { tape: true } }); return { gl: true, ui: tag('মিটার', S.P(0, 0.3, 0.45)) }; }
  if (t < S.A(2)) { W3.frame({ cam: C2.table(0.06, 0.26, 0.36, 36), k1: {}, v2: { ruler: true, pen: [0.03, -0.045] } }); return { gl: true, ui: tag('সেন্টিমিটার', S.P(1, 0.3, 0.45)) }; }
  if (t < S.A(3)) { W3.frame({ cam: C2.coins(), k1: {}, v2: { coins: 10 } }); return { gl: true, ui: tag('মিলিমিটার', S.P(2, 0.3, 0.45)) }; }
  W3.frame({ cam: C2.km(), v2: { km: true } });
  return { gl: true, ui: tag('কিলোমিটার', S.P(3, 0.3, 0.45)) };
});
