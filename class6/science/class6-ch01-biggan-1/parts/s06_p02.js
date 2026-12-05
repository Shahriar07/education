/* ৬খ: case 1: guessing will not do: rice on the balance, medicine by the spoon; the definition of পরিমাপ */
part('s06_p02', { scene: 6, label: '৬খ', title: "ঘটনা ১: পরিমাপ",
  screen: "দোকানের নিক্তি সমান হয়ে থাকে, লেবেল 'চাল' আর 'বাটখারা'। তারপর টেবিলে কাশির সিরাপ আর মাপের ঢাকনা, লেবেল '৫ মিলি'। টার্ম কার্ড পরিমাপ / Measurement আর বইয়ের সংজ্ঞা।" }, [
  { c: "কিন্তু বাজারে চাল কিনতে আন্দাজে চলে না। পাল্লায় মেপে নিতে হয়।" },
  { c: "ওষুধও খেতে হয় মেপে। যেমন সিরাপের মাপের ঢাকনায় পাঁচ মিলি।" },
  { c: "কোনো কিছুর পরিমাণ নির্ণয় করাই হলো পরিমাপ।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(1)) {
    const th = 0.18 * (1 - ease(S.P(0, 0.25, 0.7)));
    const P = W3.frame({ cam: C11.nikti(), nikti: th });
    const [lx, ly] = P(NK.X - NK.ARM, NK.Y + 0.1, 0.15), [rx, ry] = P(NK.X + NK.ARM, NK.Y + 0.1, 0.15);
    u += lab(lx, ly - 30, 'চাল', 'name', S.P(0, 0.1, 0.2)) + lab(rx, ry - 30, 'বাটখারা', 'name', S.P(0, 0.15, 0.25));
    u += badgeCase(1, S.P(0, 0, 0.15));
    return { gl: true, svg: s, ui: u };
  }
  const P = W3.frame({ cam: { pos: [K1.X + 0.03, K1.TY + 0.16, K1.Z + 0.36], look: [K1.X + 0.03, K1.TY + 0.04, K1.Z], fov: 34 }, k1: { syrup: { x: 0, z: 0 } } });
  const [cx, cy] = kp(P, 0.07, 0.02, 0.03); u += labQ(cx + 160, cy - 40, '৫ মিলি', Y, S.P(1, 0.4, 0.55)) + badgeCase(1, 1);
  s += path3(P, [[K1.X + 0.09, K1.TY + 0.018, K1.Z + 0.03], [K1.X + 0.13, K1.TY + 0.03, K1.Z + 0.03]], Y, 5, '', S.P(1, 0.4, 0.55));
  if (t >= S.A(2)) u += termCard('পরিমাপ', 'Measurement', S.P(2, 0.05, 0.25), 1, 960, 320, 0.85) +
    `<div class="abs" style="left:260px;top:560px;width:1400px;text-align:center;opacity:${S.P(2, 0.3, 0.45).toFixed(2)}"><div class="qcard" style="font-size:52px;padding:24px 30px 18px">কোনো কিছুর পরিমাণ নির্ণয় করাই হলো পরিমাপ</div></div>`;
  return { gl: true, svg: s, ui: u };
});
