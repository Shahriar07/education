/* ৪খ: the valency table (p. 77), row by row: অধাতু, ধাতু, যৌগমূলক under যোজনী ১ to ৪; the radicals' row lit; term card. */
part('s04_p02', { scene: 4, label: '৪খ', title: "যোজনীর সারণি ও যৌগমূলক",
  screen: "নেভি সারণি: মাথায় 'যোজনী ১ ২ ৩ ৪' (গোলাপি)। সারি একে একে: অধাতু (১ H, F, Cl, Br, I; ২ O, S, C; ৩ N, P; ৪ C, S), ধাতু (১ Na, K, Cu, Ag, Au; ২ Mg, Ca, Fe, Cu, Zn, Sn, Pb; ৩ Al, Fe, Au; ৪ Sn, Pb), যৌগমূলক (বেগুনি: ১ NH₄⁺, OH⁻, NO₂⁻, NO₃⁻, HCO₃⁻; ২ CO₃²⁻, SO₃²⁻, SO₄²⁻; ৩ PO₄³⁻)। তারপর আগের দুই সারি ম্লান, যৌগমূলকের সারি উজ্জ্বল। টার্ম কার্ড: যৌগমূলক / Radical।" }, [
  { c: "কয়েকটি মৌলের যোজনী এই সারণিতে। প্রথম সারিতে অধাতু, দ্বিতীয় সারিতে ধাতু।" },
  { c: "তৃতীয় সারিতে কিছু পরমাণুর দল, যেমন SO₄, CO₃, NO₃, NH₄।" },
  { c: "এরা একা স্বাধীনভাবে থাকে না, কিন্তু যৌগ তৈরির সময় একটা পরমাণুর মতো একসাথে অংশ নেয়।" },
  { c: "এমন দলকে বলে যৌগমূলক।" }
], function (t, S) {
  let s = bg2(), u = '';
  const rows = [['অধাতু', ['H, F, Cl, Br, I', 'O, S, C', 'N, P', 'C, S'], 'w', [0, 0.2]], ['ধাতু', ['Na, K, Cu, Ag, Au', 'Mg, Ca, Fe, Cu,<br>Zn, Sn, Pb', 'Al, Fe, Au', 'Sn, Pb'], 'w', [0, 0.55]],
    ['যৌগমূলক', [['NH4^+', 'OH^-', 'NO2^-', 'NO3^-', 'HCO3^-'], ['CO3^2-', 'SO3^2-', 'SO4^2-'], ['PO4^3-'], []], 'v', [1, 0]]];
  const x0 = 110, cw = [300, 400, 400, 300, 300], y0 = 160, top = S.P(0, 0, 0.1);
  u += fpanel(x0 - 20, y0 - 20, 1740, 680, top);
  const cell = (x, y, w, h, html, col, o, size = 44) => `<div class="abs" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;text-align:center;color:${col};font-weight:700;font-size:${size}px;line-height:1.3;opacity:${cl(o).toFixed(2)};border-bottom:3px solid ${SETK ? '#33488c' : '#e6dcc6'}"><div>${html}</div></div>`;
  let x = x0; u += cell(x, y0, cw[0], 90, '', INKG, top); x += cw[0]; ['১', '২', '৩', '৪'].forEach((n, i) => { u += cell(x, y0, cw[i + 1], 90, `যোজনী ${cq8(n, 'p')}`, INKG, top, 46); x += cw[i + 1]; });
  rows.forEach(([nm, vals, k, [sg, p]], r) => { const q = S.P(sg, p, p + 0.15); if (q <= 0) return; const dim = (t >= S.A(1) && r < 2) ? 0.85 : 1, y = y0 + 90 + r * 175, col = k === 'v' ? C88('v') : INKG;
    let xx = x0; u += cell(xx, y, cw[0], 175, nm, k === 'v' ? C88('v') : C88('y'), q * dim, 48); xx += cw[0];
    vals.forEach((v, i) => { const h = Array.isArray(v) ? v.map(f => fm8(f)).join(', ').replace(/, (?=<span[^>]*>(NO3|SO4|HCO3))/, ',<br>') : v; u += cell(xx, y, cw[i + 1], 175, h || '–', col, q * dim, 42); xx += cw[i + 1]; }); });
  if (t >= S.A(2)) u += labK(960, 900, 'একা থাকে না, যৌগে একসাথে অংশ নেয়', 'v', S.P(2, 0.2, 0.35) * (t >= S.A(3) ? 0.85 : 1), 44);
  if (t >= S.A(3)) u += termK('যৌগমূলক', 'Radical', S.P(3, 0.05, 0.3), 1, 1560, 700);
  return { svg: s, ui: u };
});
