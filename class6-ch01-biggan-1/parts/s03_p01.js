/* ৩ক: how science finds out: observation, experiment, reasoning */
part('s03_p01', { scene: 3, label: '৩ক', first: true, title: "বিজ্ঞান কীভাবে জানে",
  screen: "প্রশ্ন-কার্ড; তারপর তিনটি কার্ড, প্রতিটিতে ছবি: পর্যবেক্ষণ (চোখ), পরীক্ষা-নিরীক্ষা (দুটি গ্লাস), যৌক্তিক চিন্তা (ধাপে ধাপে তীর)। নিচে বাক্য।" }, [
  { c: "কিন্তু বিজ্ঞানীরা নতুন কিছু জানেন কীভাবে?", d: 4.6 },
  { c: "তিনভাবে: পর্যবেক্ষণ, পরীক্ষা-নিরীক্ষা আর যৌক্তিক চিন্তা।" },
  { c: "জ্ঞান যেমন বিজ্ঞান, জ্ঞান অর্জনের এই প্রক্রিয়াও বিজ্ঞান।" }
], function (t, S) {
  let s = bg(NAVY), u = '';
  u += card('বিজ্ঞানীরা নতুন কিছু জানেন কীভাবে?', S.P(0, 0.05, 0.2), t < S.A(1) ? 1 : 1 - S.P(1, 0, 0.1), 380, 1300, 68);
  if (t >= S.A(1)) {
    const items = ['পর্যবেক্ষণ', 'পরীক্ষা-নিরীক্ষা', 'যৌক্তিক চিন্তা'], at = [0.2, 0.4, 0.62];
    items.forEach((w, i) => { const p = S.P(1, at[i], at[i] + 0.15); if (p <= 0) return; const x = 440 + i * 520, y = 470, o = cl(p * 3);
      s += `<rect x="${x - 230}" y="${y - 200}" width="460" height="400" rx="36" fill="#1b2b5c" stroke="#33488c" stroke-width="3" opacity="${o.toFixed(2)}"/><circle cx="${x}" cy="${y - 50}" r="95" fill="#fff" opacity="${o.toFixed(2)}"/>`;
      if (i === 0) s += eye(x, y - 50, 0.85, 0, 0, o);
      if (i === 1) s += `<g opacity="${o.toFixed(2)}">` + [-38, 38].map((dx, k) => `<path d="M${x + dx - 26} ${y - 110} L${x + dx - 20} ${y + 5} L${x + dx + 20} ${y + 5} L${x + dx + 26} ${y - 110}" fill="${k ? Q1.warm : Q1.cold}" fill-opacity=".45" stroke="#0f1b3d" stroke-width="5" stroke-linejoin="round"/>`).join('') + `</g>`;
      if (i === 2) s += `<g opacity="${o.toFixed(2)}">${[0, 1, 2].map(k => `<circle cx="${x - 60 + k * 60}" cy="${y - 50}" r="18" fill="${Y}" stroke="#0f1b3d" stroke-width="5"/>`).join('')}<path d="M${x - 40} ${y - 50} L${x - 22} ${y - 50} M${x + 20} ${y - 50} L${x + 38} ${y - 50}" stroke="#0f1b3d" stroke-width="6" stroke-linecap="round"/></g>`;
      u += `<div class="abs" style="left:${x - 230}px;top:${y + 75}px;width:460px;text-align:center;color:#fff;font-size:56px;font-weight:700;opacity:${o.toFixed(2)}">${w}</div>`; });
  }
  if (t >= S.A(2)) u += `<div class="abs" style="left:0;width:1920px;top:740px;text-align:center;color:${Y};font-size:56px;font-weight:700;opacity:${S.P(2, 0.3, 0.5).toFixed(2)}">জ্ঞান অর্জনের প্রক্রিয়াও বিজ্ঞান</div>`;
  return { svg: s, ui: u };
});
