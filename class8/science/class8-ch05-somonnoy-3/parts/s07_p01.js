/* ৭ক: around us: a hot afternoon in the village yard (palm-leaf fan, gamcha on the bench, heat shimmer), then a city bus seat by an open
   window; both tagged "চর্ম: ঘাম" */
part('s07_p01', { scene: 7, label: '৭ক', first: true, title: "গরম দুপুরে ঘাম",
  screen: "গ্রামের উঠান, চৈত্রের দুপুর, কড়া রোদ, ছায়া; বাঁশের মাচায় তালপাতার পাখা আর লাল-সাদা গামছা; বাতাসে তাপের ঢেউ। ট্যাগ 'গ্রাম'। তারপর শহরের বাসের ভেতর, জানালার পাশের সিট থেকে রাস্তা দেখা যায়; ট্যাগ 'শহর'। দুই জায়গায় কমলা লেবেল 'চর্ম: ঘাম'।" }, [
  { c: "চৈত্রের দুপুর। গ্রামের উঠানে তালপাতার পাখা, ঘাম মোছার গামছা।" },
  { c: "শহরে গরম দুপুরে বাসে বসেও গা ঘামে।" },
  { c: "দুই জায়গাতেই কাজ করছে চর্ম। ঘামের সাথে বেরিয়ে যাচ্ছে রেচন পদার্থ।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(1)) {
    const P = W3.frame({ cam: CV853.yard(ease(S.P(0, 0, 1))), sun: [-4, 30, 10], v853: { yard: true } });
    for (let i = 0; i < 4; i++) { const x0 = 360 + i * 380, ph = (t * 0.5 + i * 0.3) % 1; let d = ''; for (let j = 0; j <= 14; j++) { const y = 640 - ph * 120 - j * 16; d += (j ? 'L' : 'M') + F(x0 + 10 * Math.sin(j * 0.9 + t * 5)) + ' ' + F(y); }
      s += `<path d="${d}" fill="none" stroke="${NL('heat')}" stroke-width="6" stroke-linecap="round" opacity="${(0.55 * (1 - ph)).toFixed(2)}"/>`; }
    u += labK(300, 200, 'গ্রাম', 'w', 1, 44);
    u += labK(1500, 300, 'চর্ম: ঘাম', 'skin', S.P(0, 0.5, 0.65), 48);
    return { gl: true, svg: s, ui: u };
  }
  const xb = 40 + (t - S.A(1)) * 4;
  W3.frame({ cam: W3.seat(xb), busX: xb });
  u += labK(300, 200, 'শহর', 'w', 1, 44);
  if (t >= S.A(2)) u += labK(960, 300, 'চর্ম: ঘাম', 'skin', S.P(2, 0.3, 0.45), 52);
  return { gl: true, svg: s, ui: u };
});
