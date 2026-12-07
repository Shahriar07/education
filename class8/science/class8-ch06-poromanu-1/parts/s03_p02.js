/* ৩খ: village coal and a city pencil lead are both carbon; atomic number 6 tells 6 protons and 6 electrons, not the neutrons */
part('s03_p02', { scene: 3, label: '৩খ', title: "কার্বনের পারমাণবিক সংখ্যা ৬",
  screen: "গ্রামের রান্নাঘরে মাটির চুলায় আর টিনের থালায় কয়লা (ক্যামেরা চুলা থেকে কয়লার স্তূপে প্যান), তারপর শহরের পড়ার টেবিলে পেনসিলের শিসে জুম। লেবেল: কার্বন। প্রশ্নের পরে ক্রিম প্যানেলে কার্বন পরমাণু: ৬টি লাল প্রোটন, ৬টি সবুজ ইলেকট্রন (২ ও ৪); নিউট্রনের জায়গায় নীল প্রশ্নবোধক।" }, [
  { c: "গ্রামের চুলার কয়লা আর শহরে তোমার পেনসিলের শিস, দুটোতেই আছে কার্বন।" },
  { c: "কার্বনের পারমাণবিক সংখ্যা ছয়। এ থেকে কী কী জানা যায়?", d: 6.5 },
  { c: "জানা যায়, এর প্রোটন ছয়টা, ইলেকট্রনও ছয়টা। কিন্তু নিউট্রন কয়টা, তা জানা যায় না।" }
], function (t, S) {
  let s = '', u = '', gl = false;
  if (t < S.A(1)) { gl = true;
    const half = S.P(0) < 0.5;
    const cam = half ? W3.mix(CV81.ch(1.2, 0.8, -0.25), CV81.ch(0.9, 0.55, 0.25), ease(S.P(0, 0, 0.48))) : W3.mix(CV81.dtPencil(0.5), CV81.dtPencil(0.2), ease(S.P(0, 0.5, 0.95)));
    const P = W3.frame({ cam, v81: half ? { ch: true } : { dt: { paper: 'none', grains: [] } } });
    if (half) { const [x, y] = P(Q8.CH.X + 0.15, 0.12, -0.45); u += labK(x, y - 80, 'কয়লা: কার্বন', 'w', S.P(0, 0.1, 0.2), 48); }
    else { const [x, y] = P(Q8.DT.X + 0.2 + 0.1 * Math.cos(0.5), Q8.DT.TY + 0.0042, Q8.DT.TZ + 0.1 - 0.1 * Math.sin(0.5)); u += labK(x, y - 120, 'পেনসিলের শিস: কার্বন', 'w', S.P(0, 0.6, 0.7), 48); }
    if (S.P(0) > 0.47 && S.P(0) < 0.53) s += `<rect width="1920" height="1080" fill="#fff" opacity="${(1 - Math.abs(S.P(0) - 0.5) / 0.03).toFixed(2)}"/>`;
  } else {
    s += bg2() + defs71();
    const k = t >= S.A(2) ? 1 : 0, ph = t * 0.6;
    s += atom2(700, 520, { np: 6, nn: 0, shells: [2, 4], radii: [150, 250], r: 26, re: 20, ph, el: k ? ease(S.P(2, 0.3, 0.5)) : 0, app: k ? 6 * ease(S.P(2, 0.05, 0.3)) : 0 }, 1);
    u += labK(700, 200, 'কার্বন', 'w', 1, 52);
    u += valBox(1450, 300, 'পারমাণবিক সংখ্যা', BN(6), 'Z', S.P(1, 0.05, 0.2), 56);
    if (k) { u += valBox(1450, 440, 'প্রোটন', BN(6), 'p', S.P(2, 0.1, 0.2)); u += valBox(1450, 560, 'ইলেকট্রন', BN(6), 'e', S.P(2, 0.3, 0.4)); u += valBox(1450, 680, 'নিউট্রন', '?', 'n', S.P(2, 0.6, 0.7));
      if (S.P(2) > 0.6) s += `<g opacity="${S.P(2, 0.6, 0.7).toFixed(2)}"><circle cx="700" cy="520" r="62" fill="${K2C.b.f}" stroke="${K2C.b.b}" stroke-width="5" stroke-dasharray="10 10" opacity=".85"/><text x="700" y="548" text-anchor="middle" font-family="Hind Siliguri" font-weight="700" font-size="80" fill="${K2C.b.t}">?</text></g>`; }
    u += scaleNote(1440, 30, 1);
  }
  return { gl, svg: s, ui: u };
});
