/* ৪ঘ: how empty? If the school field were one atom, its nucleus would be a mustard seed in the middle (beyond the book, approved;
   the nucleus is about 1/100 000 of the atom across, so 100 m -> 1 mm; no number spoken). Then Bohr: fixed orbits (2D, two models) */
part('s04_p04', { scene: 4, label: '৪ঘ', last: true, title: "কত ফাঁকা? আর বোরের কক্ষপথ",
  screen: "স্কুলের মাঠ, ওপর থেকে; ক্যামেরা মাঝখান থেকে পিছিয়ে পুরো মাঠ দেখায়; লেবেল \"পুরো মাঠ = একটা পরমাণু\"। মাঝখানের দাগে গোল লেন্সে একটা সর্ষে দানা, \"নিউক্লিয়াস\"। তারপর দুটি মডেল পাশাপাশি (2D): রাদারফোর্ড (ইলেকট্রন এলোমেলো পথে, নির্দিষ্ট পথ নেই) আর বোর (ইলেকট্রন নির্দিষ্ট বৃত্তাকার কক্ষপথে)।" }, [
  { c: "কত ফাঁকা? ধরো, তোমার স্কুলের পুরো মাঠটা একটা পরমাণু।" },
  { c: "তাহলে নিউক্লিয়াস হবে মাঠের ঠিক মাঝখানে পড়ে থাকা একটা সর্ষে দানার মতো!" },
  { c: "পরে বোর বললেন, ইলেকট্রন যেকোনো পথে নয়, কিছু নির্দিষ্ট কক্ষপথে ঘোরে।" }
], function (t, S) {
  let s = '', u = '', gl = false;
  if (t < S.A(2)) { gl = true;
    const Fd = ROAD.FIELD, h = 6 + 90 * ease(S.P(0, 0.1, 0.9));
    const P = W3.frame({ cam: { pos: [Fd.X, h, 0.01], look: [Fd.X, 0, 0], fov: 50, up: [0, 0, -1] } });
    u += labK(960, 140, 'পুরো মাঠ = একটা পরমাণু', 'w', S.P(0, 0.6, 0.75), 50);
    if (t >= S.A(1)) { const [cx, cy] = P(Fd.X, 0, 0);
      const inner = `<rect x="1100" y="260" width="520" height="520" fill="#7da35a"/>` + Array.from({ length: 40 }, (_, i) => `<line x1="${1100 + (i * 37) % 520}" y1="${260 + (i * 61) % 520}" x2="${1100 + (i * 37) % 520 + 8}" y2="${260 + (i * 61) % 520 - 26}" stroke="#5b8a3c" stroke-width="5"/>`).join('') +
        `<ellipse cx="1360" cy="532" rx="30" ry="9" fill="#000" opacity=".25"/><circle cx="1360" cy="520" r="28" fill="url(#mus)"/><defs><radialGradient id="mus" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#f6e2a0"/><stop offset=".5" stop-color="#c9902e"/><stop offset="1" stop-color="#6e4314"/></radialGradient></defs>`;
      s += `<line x1="${F(cx)}" y1="${F(cy)}" x2="1160" y2="560" stroke="#fff" stroke-width="6" stroke-dasharray="4 12" opacity="${S.P(1, 0.1, 0.25).toFixed(2)}"/><circle cx="${F(cx)}" cy="${F(cy)}" r="14" fill="none" stroke="#fff" stroke-width="5" opacity="${S.P(1, 0.1, 0.25).toFixed(2)}"/>`;
      s += lens(1360, 520, 240, inner, S.P(1, 0.15, 0.3), 'lmus'); u += labK(1360, 820, 'সর্ষে দানা = নিউক্লিয়াস', 'v', S.P(1, 0.35, 0.45), 48); }
  } else { s += bg2() + defs71(); const ph = (t - S.A(2)) * 0.8, o = S.P(2, 0, 0.15);
    /* Rutherford: electrons on wandering paths, no orbit; Bohr: fixed circles */
    s += nuc2(520, 560, 3, 4, 14, o, 0.8);
    for (let i = 0; i < 3; i++) { const a = ph * (1.1 + 0.3 * i) + i * 2, r = 150 + 80 * Math.sin(ph * 0.7 + i * 1.7) + 40 * i; s += part2(520 + r * Math.cos(a), 560 + r * 0.8 * Math.sin(a * 1.3), 20, 'e', o); }
    s += atom2(1400, 560, { np: 3, nn: 4, shells: [2, 1], radii: [150, 260], r: 14, re: 20, ph, orb: ease(S.P(2, 0.2, 0.6)) }, o);
    u += labK(520, 200, 'রাদারফোর্ড: নির্দিষ্ট পথ নেই', 'w', o, 46); u += labK(1400, 200, 'বোর: নির্দিষ্ট কক্ষপথ', 'g', S.P(2, 0.2, 0.35), 46);
    u += scaleNote(1440, 30, o);
  }
  return { gl, svg: s, ui: u };
});
