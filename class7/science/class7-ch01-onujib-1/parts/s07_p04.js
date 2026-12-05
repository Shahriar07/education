/* ৭ঘ: a question: why can bacteria multiply in milk, but a virus cannot on its own? Pause; the answer */
part('s07_p04', { scene: 7, label: '৭ঘ', last: true, title: "প্রশ্ন: দুধে কে বাড়ে?",
  screen: "প্রশ্ন-কার্ড। বাঁয়ে দুধের বাটির ছবিতে টিল ব্যাকটেরিয়া ভাগ হয়ে বাড়ছে; ডানে একই দুধে একটা বেগুনি ভাইরাস, যেমন ছিল তেমনই, ধূসর। থামা (প্রশ্নচিহ্ন ঘোরে)। উত্তর: ডানে ছবির পাশে \"জীবদেহের বাইরে: জীবনের লক্ষণ নেই\", তারপর ভাইরাস একটা কোষের ভেতরে ঢুকে রঙিন হয়।" }, [
  { c: "এবার তুমি ভাবো। দুধে ব্যাকটেরিয়া রাখলে সংখ্যায় বাড়ে। কিন্তু দুধে ভাইরাস রাখলে একা একা বাড়ে না। কেন?", d: 9.5 },
  { c: "উত্তর: ব্যাকটেরিয়া নিজেই একটা জীবকোষ। ভাইরাস জীবদেহের বাইরে জীবনের কোনো লক্ষণ দেখায় না।" },
  { c: "অন্য জীবের দেহে ঢুকলে তবেই সে বাড়তে পারে।" }
], function (t, S) {
  let s = defs71() + bg2(), u = '';
  u += card('দুধে কে নিজে নিজে বাড়ে?', S.P(0, 0, 0.1), 1, 130, 1000, 58);
  const bowl = (x, inner) => `<ellipse cx="${x}" cy="600" rx="330" ry="250" fill="#fffef6" stroke="#cfc6ad" stroke-width="10"/>${inner}`;
  const g = S.P(0, 0.1, 0.6), n = Math.round(2 * Math.pow(2, 3 * g));
  let b = ''; for (let i = 0; i < n; i++) { const a = i * 2.39996, rr = Math.sqrt((i + 0.5) / 16) * 200; b += bacillus(500 + rr * Math.cos(a), 600 + rr * Math.sin(a) * 0.7, 70, 24, a * 1.7, 1, 't'); }
  s += bowl(500, b); u += labK(500, 900 - 30, 'ব্যাকটেরিয়া: বাড়ে', 't', S.P(0, 0.2, 0.3), 48);
  const inHost = S.P(2, 0.1, 0.6);
  s += `<ellipse cx="1420" cy="600" rx="330" ry="250" fill="#fffef6" stroke="#cfc6ad" stroke-width="10" opacity="${(1 - inHost).toFixed(2)}"/>`;
  if (inHost > 0) s += `<ellipse cx="1420" cy="600" rx="300" ry="230" fill="#fff6ee" stroke="#F2965A" stroke-width="10" stroke-dasharray="26 14" opacity="${inHost.toFixed(2)}"/>`;
  s += virusCore(1420, 600, 200, 0, t >= S.A(2) ? 1 - S.P(2, 0.5, 0.8) : S.P(0, 0.3, 0.5));
  u += labK(1420, 900 - 30, t < S.A(2) ? 'ভাইরাস: বাড়ে না' : 'অন্য জীবের দেহে: বাড়ে', t < S.A(2) ? 'v' : 'o', S.P(0, 0.35, 0.45), 48);
  if (t < S.A(1)) { const q = S.P(0, 0.62, 0.7); if (q > 0) u += `<div class="abs" style="left:880px;top:520px;width:160px;text-align:center;font-weight:700;font-size:140px;color:#E9B12E;opacity:${q.toFixed(2)};transform:rotate(${F(10 * Math.sin(t * 3))}deg)">?</div>`; }
  if (t >= S.A(1) && t < S.A(2)) u += labK(1420, 370, 'জীবদেহের বাইরে: জীবনের লক্ষণ নেই', 'w', S.P(1, 0.4, 0.55), 44);
  return { svg: s, ui: u };
});
