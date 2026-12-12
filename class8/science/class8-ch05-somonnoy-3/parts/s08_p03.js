/* ৮গ: the book's activity 2: breath on a hand mirror on a cold morning (from outside the frame); the mirror clouds over, then clears;
   both questions to the comments */
part('s08_p03', { scene: 8, label: '৮গ', last: true, title: "নিজে করো: আয়না",
  screen: "টেবিলে গোল আয়না, সামনে থেকে। ফ্রেমের বাইরে থেকে নিঃশ্বাসের সাদা ঝাপটা আসে, আয়না সাদা ঘোলা হয়, তারপর ধীরে স্বচ্ছ। প্যানেলে ধাপ ৪। শেষে প্রশ্ন-কার্ড: চুনের পানি ঘোলা হলো কেন, আয়না ঘোলা হলো কেন? উত্তর কমেন্টে লিখে জানাও।" }, [
  { c: "আরেকটা কাজ। শীতের সকালে আয়নার খুব কাছে নিঃশ্বাস ছাড়ো।" },
  { c: "আয়না ঘোলা হয়ে যাবে, তারপর ধীরে ধীরে আবার স্বচ্ছ হবে।" },
  { c: "চুনের পানি ঘোলা হলো কেন, আয়না ঘোলা হলো কেন? উত্তরটা কমেন্টে লিখে জানাও।", d: 2 }
], function (t, S) {
  let s = '', u = '';
  const tb = S.A(0) + 3.5, fog = t < tb ? 0 : t < S.A(1) + 1 ? cl((t - tb) / 0.6) : 1 - cl((t - S.A(1) - 1) / 4);
  const P = W3.frame({ cam: CV853.mirror(ease(S.P(0, 0, 0.7))), sun: [-6, 20, 14], v81: { vr: { tip: 0, fill: 0 } }, v853: { mirror: { fog } } });
  if (t > tb - 0.6 && t < tb + 1.2) for (let i = 0; i < 4; i++) { const k = cl((t - tb + 0.6 - i * 0.12) / 1.2); s += `<circle cx="${F(960 + 80 * (i - 1.5))}" cy="${F(1080 - 520 * k)}" r="${F(40 + 40 * k)}" fill="#ffffff" opacity="${(0.5 * (1 - k)).toFixed(2)}"/>`; }
  u += panel(60, 220, 600, 200, 1) + `<div class="abs" style="left:100px;top:255px;width:540px;color:#0f1b3d;font-weight:600;font-size:44px;line-height:1.5"><b style="color:#145C54">৪</b> আয়নার কাছে নিঃশ্বাস ছাড়ো</div>`;
  if (t >= tb) u += labK(1450, 300, fog > 0.5 ? 'আয়না ঘোলা' : 'আবার স্বচ্ছ', fog > 0.5 ? 'w' : 'b', 1, 46);
  if (t >= S.A(2)) u += card(`<div style="font-size:54px">চুনের পানি ঘোলা হলো কেন?<br>আয়না ঘোলা হলো কেন?<br><span style="color:#145C54">উত্তরটা কমেন্টে লিখে জানাও</span></div>`, S.P(2, 0, 0.1), 1, 300, 1300, 54);
  return { gl: true, svg: s, ui: u };
});
