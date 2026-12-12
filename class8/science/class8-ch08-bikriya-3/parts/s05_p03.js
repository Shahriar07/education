/* ৫গ: inside the solution, as চিত্র ৮.৪ arranges it: NaCl ⇌ Na⁺ + Cl⁻, H₂O ⇌ H⁺ + OH⁻; Cl⁻ and OH⁻ drift to the anode (+),
   Na⁺ and H⁺ to the cathode (−); e⁻ in the wire. Cations light pink, anions light blue. */
part('s05_p03', { scene: 5, label: '৫গ', title: "দ্রবণের ভেতরে আয়ন",
  screen: "2D পাত্র: বাঁয়ে অ্যানোড (+), ডানে ক্যাথোড (−), উপরে ব্যাটারি ও তার; ভেতরে আয়ন: Na⁺ ও H⁺ গোলাপি, Cl⁻ ও OH⁻ নীল, প্রথমে এলোমেলো, তারপর ঋণাত্মকগুলো অ্যানোডের দিকে, ধনাত্মকগুলো ক্যাথোডের দিকে সরে; তারে e⁻ চলে। উপরে দুই সমীকরণ: NaCl ⇌ Na⁺ + Cl⁻; H₂O ⇌ H⁺ + OH⁻।" }, [
  { c: "পানিতে লবণ ভেঙে থাকে সোডিয়াম আয়ন আর ক্লোরাইড আয়ন হিসেবে। পানির সামান্য অংশও হাইড্রোজেন আয়ন আর হাইড্রক্সাইড আয়নে ভাঙে।" },
  { c: "ঋণাত্মক ক্লোরাইড আর হাইড্রক্সাইড আয়ন যায় ধনাত্মক অ্যানোডের দিকে।" },
  { c: "ধনাত্মক সোডিয়াম আর হাইড্রোজেন আয়ন যায় ঋণাত্মক ক্যাথোডের দিকে। আর তার দিয়ে চলে ইলেকট্রন।" }
], function (t, S) {
  let s = bg2(), u = '';
  const X0 = 560, X1 = 1360, Y0 = 470, Y1 = 900, aX = 660, cX = 1260;
  s += `<rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" rx="20" fill="${G88('b')}" fill-opacity="0.12" stroke="#cfe3f2" stroke-width="7"/>`;
  s += `<rect x="${aX - 18}" y="${Y0 - 70}" width="36" height="${Y1 - Y0 + 20}" fill="#9aa5b0"/><rect x="${cX - 18}" y="${Y0 - 70}" width="36" height="${Y1 - Y0 + 20}" fill="#9aa5b0"/>`;
  s += `<path d="M${aX} ${Y0 - 70} V 400 H 880 M 1040 400 H ${cX} V ${Y0 - 70}" stroke="#e0a060" stroke-width="7" fill="none"/><rect x="880" y="370" width="160" height="60" rx="10" fill="#2b2f36" stroke="#fff" stroke-width="4"/>`;
  u += `<div class="abs" style="left:880px;top:372px;width:160px;text-align:center;font:700 40px 'Hind Siliguri';color:#fff">+&nbsp;&nbsp;&nbsp;−</div>`;
  u += labK(aX - 180, Y1 - 30, 'অ্যানোড (+)', 'r', 1, 42) + labK(cX + 180, Y1 - 30, 'ক্যাথোড (−)', 'b', 1, 42);
  u += fpanel(300, 160, 1320, 170, S.P(0, 0, 0.1));
  u += eq88(300, 660, 172, [['NaCl', 'w', S.P(0, 0.05, 0.15)], ['⇌', 0, S.P(0, 0.1, 0.2)], ['Na^+', 'p', S.P(0, 0.15, 0.25)], ['+', 0, S.P(0, 0.2, 0.3)], ['Cl^-', 'b', S.P(0, 0.25, 0.35)]], 1, 56);
  u += eq88(960, 660, 172, [['H2O', 'w', S.P(0, 0.5, 0.6)], ['⇌', 0, S.P(0, 0.55, 0.65)], ['H^+', 'p', S.P(0, 0.6, 0.7)], ['+', 0, S.P(0, 0.65, 0.75)], ['OH^-', 'b', S.P(0, 0.7, 0.8)]], 1, 56);
  const mv = ease(S.P(1, 0, 0.9)), mvP = ease(S.P(2, 0, 0.9));
  const ions = [['Na', '+', 'p'], ['Cl', '−', 'b'], ['H', '+', 'p'], ['OH', '−', 'b'], ['Na', '+', 'p'], ['Cl', '−', 'b'], ['Na', '+', 'p'], ['Cl', '−', 'b']];
  ions.forEach(([el, sg, kk], i) => { const hx = X0 + 220 + (i % 4) * 130 + (Math.floor(i / 4) % 2) * 60, hy = Y0 + 120 + Math.floor(i / 4) * 170;
    const neg = sg === '−', m = neg ? mv : mvP, tx = neg ? aX + 60 + (i % 2) * 40 : cX - 60 - (i % 2) * 40, ty = Y0 + 80 + (i % 4) * 85;
    const x = hx + (tx - hx) * m + 6 * Math.sin(t * 2 + i), y = hy + (ty - hy) * m + 6 * Math.cos(t * 1.7 + i);
    s += `<g opacity="${S.P(0, 0.3, 0.5).toFixed(2)}"><circle cx="${F(x)}" cy="${F(y)}" r="40" fill="${G88(kk)}" stroke="#fff" stroke-width="4"/><text x="${F(x)}" y="${F(y + 14)}" text-anchor="middle" font-family="Hind Siliguri, Arial" font-weight="700" font-size="${el.length > 1 ? 34 : 40}" fill="#1a1a2e">${el}<tspan font-size="30" dy="-16">${sg}</tspan></text></g>`; });
  if (t >= S.A(2)) for (let i = 0; i < 5; i++) { const f = (t * 0.3 + i / 5) % 1, x = aX + (cX - aX) * f, y = 400; s += `<circle cx="${F(x)}" cy="${y}" r="14" fill="${G88('g')}"/>`; }
  if (t >= S.A(2)) u += labK(1500, 400, 'ইলেকট্রন', 'g', S.P(2, 0.6, 0.75), 42);
  return { svg: s, ui: u };
});
