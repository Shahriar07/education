/* ৭ক: measurement around us: four quick examples, each tagged number + unit */
part('s07_p01', { scene: 7, label: '৭ক', first: true, title: "চারপাশে পরিমাপ",
  screen: "চারটি দ্রুত দৃশ্য, প্রতিটিতে 'সংখ্যা + একক' ট্যাগ: দোকানের পাল্লায় চাল (২ কেজি), কাপড়ের ওপর দর্জির ফিতা (৩৮ ইঞ্চি, লাল দাগ), স্কুলের বারান্দায় ঘণ্টা আর ঘড়ি (সকাল ১০টা), কাশির সিরাপের ঢাকনা (৫ মিলি)।" }, [
  { c: "চারপাশে দেখো, সব জায়গায় পরিমাপ। হাটে চাল কেনা হয় কেজিতে: দুই কেজি।" },
  { c: "দর্জি ফিতা দিয়ে মাপে: আটত্রিশ ইঞ্চি।" },
  { c: "স্কুলের ঘণ্টা বাজে সকাল দশটায়।" },
  { c: "আর সিরাপ খেতে হয় পাঁচ মিলি।" }
], function (t, S) {
  const tag = (n, un, p) => `<div class="abs" style="left:0;width:1920px;top:170px;display:flex;justify-content:center;opacity:${cl(p).toFixed(2)}"><div style="background:rgba(15,27,61,.94);border:3px solid #33488c;border-radius:30px;padding:18px 40px 12px;font-size:66px;font-weight:700;color:#fff"><span style="color:${Y}">${n}</span> ${un}</div></div>`;
  if (t < S.A(1)) { W3.frame({ cam: C11.nikti(), nikti: 0 }); return { gl: true, ui: tag('২', 'কেজি', S.P(0, 0.55, 0.7)) }; }
  if (t < S.A(2)) { const P = W3.frame({ cam: { pos: [K1.X + 0.06, K1.TY + 0.5, K1.Z + 0.55], look: [K1.X + 0.06, K1.TY, K1.Z + 0.02], fov: 40 }, k1: { tape: true } });
    const x38 = 0.1 - 0.762 + 38 * 0.0254, [x, y] = kp(P, x38, 0.006, 0.05);
    return { gl: true, svg: `<circle cx="${F(x)}" cy="${F(y)}" r="34" fill="none" stroke="#c0392b" stroke-width="7" opacity="${S.P(1, 0.4, 0.55).toFixed(2)}"/>`, ui: tag('৩৮', 'ইঞ্চি', S.P(1, 0.4, 0.55)) }; }
  if (t < S.A(3)) { W3.frame({ cam: { pos: [K2.X - 2.4, 1.75, 4.6], look: [K2.X - 3.1, 2.15, 0.0], fov: 44 }, ver: {} });
    return { gl: true, ui: tag('সকাল ১০টা', '', S.P(2, 0.4, 0.55)) }; }
  W3.frame({ cam: { pos: [K1.X + 0.03, K1.TY + 0.16, K1.Z + 0.36], look: [K1.X + 0.03, K1.TY + 0.04, K1.Z], fov: 34 }, k1: { syrup: { x: 0, z: 0 } } });
  return { gl: true, ui: tag('৫', 'মিলি', S.P(3, 0.3, 0.45)) };
});
