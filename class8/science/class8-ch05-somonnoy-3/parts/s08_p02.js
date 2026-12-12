/* ৮খ: part 2: breath comes down the straw from outside the frame (no mouth, rule 04): puffs along the straw, bubbles in the glass; after
   a while the limewater turns milky (a clock shows the time passing) */
part('s08_p02', { scene: 8, label: '৮খ', title: "নিজে করো: ফুঁ দাও",
  screen: "পাশ থেকে গ্লাস; ফ্রেমের বাইরে থেকে স্ট্র বেয়ে নিঃশ্বাসের সাদা ঝাপটা নামে (মুখ দেখা যায় না), পানিতে বুদবুদ ওঠে। ধাপ ৩ প্যানেলে। ধীরে ধীরে পানি দুধের মতো ঘোলা হয়; লেবেল 'স্বচ্ছ' থেকে 'ঘোলা'।" }, [
  { c: "এবার স্ট্র দিয়ে চুনের পানিতে কিছুক্ষণ আস্তে ফুঁ দাও।" },
  { c: "বুদবুদ উঠছে। কিছুক্ষণ পর দেখো, স্বচ্ছ পানি ঘোলা হয়ে গেছে।" }
], function (t, S) {
  let s = '', u = '';
  const blow = t < S.A(0) + 2 ? 0 : 1, milky = t < S.A(1) ? 0 : S.P(1, 0.2, 0.8);
  const P = W3.frame({ cam: CV853.lime(0.5 + 0.5 * ease(S.P(0, 0, 0.6))), sun: [-6, 20, 14], v81: { vr: { tip: 0, fill: 0 } }, v853: { lime: { milky, blow, t } } });
  /* the breath: soft white puffs that run down the straw from beyond the frame's top right */
  if (blow) { const tip = V853.strawTip, a = V853.strawA, top = [tip[0] + Math.sin(a) * 0.42, tip[1] + Math.cos(a) * 0.42, tip[2]];
    for (let i = 0; i < 4; i++) { const k = (t * 0.7 + i / 4) % 1, p = [top[0] + (tip[0] - top[0]) * k, top[1] + (tip[1] - top[1]) * k + 0.02, top[2]], [x, y] = P(...p);
      s += `<circle cx="${F(x)}" cy="${F(y)}" r="22" fill="#ffffff" opacity="${(0.6 * (1 - k)).toFixed(2)}"/>`; }
    u += labK(1500, 220, 'নিঃশ্বাস', 'b', S.P(0, 0.35, 0.5), 44); u += labK(960, 960 - 140, 'বুদবুদ', 'b', S.P(0, 0.5, 0.65), 42); }
  u += panel(60, 220, 600, 200, 1) + `<div class="abs" style="left:100px;top:255px;width:540px;color:#0f1b3d;font-weight:600;font-size:44px;line-height:1.5"><b style="color:#145C54">৩</b> স্ট্র দিয়ে আস্তে ফুঁ দাও</div>`;
  const [gx, gy] = P(V853.strawTip[0] + 0.022, Q8.VR.TY + 0.14, V853.strawTip[2]);
  u += labK(cl(gx + 330, 300, 1700), cl(gy + 120, 200, 820), milky > 0.5 ? 'ঘোলা' : 'স্বচ্ছ', milky > 0.5 ? 'w' : 'b', t >= S.A(1) ? 1 : S.P(0, 0.1, 0.25), 48);
  return { gl: true, svg: s, ui: u };
});
