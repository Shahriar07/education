/* ২গ: the definition in the book's words, piece by piece; the force depends only on the masses and the distance, not on what is
   between them: two balls in air and in water, the same arrows. */
part('s02_p03', { scene: 2, label: '২গ', last: true, title: "মহাকর্ষের সংজ্ঞা",
  screen: "নেভি প্যানেলে সংজ্ঞা টুকরো টুকরো: 'মহাবিশ্বের যেকোনো দুটি বস্তুর মধ্যে যে আকর্ষণ বল, তা মহাকর্ষ বল; এই আকর্ষণ মহাকর্ষ'। তারপর 'নির্ভর করে: ভর (সবুজ) আর দূরত্ব (নীল)'। নিচে দুটি ছবি পাশাপাশি: বাতাসে দুটি গোলক, পানিতে দুটি গোলক; দুটোতেই একই গোলাপি তীর; লেবেল 'মাধ্যম বদলালেও বল একই'।" }, [
  { c: "মহাবিশ্বের যেকোনো দুটি বস্তুর মধ্যে যে আকর্ষণ বল, তাকে মহাকর্ষ বল বলে।" },
  { c: "আর এই আকর্ষণকে বলে মহাকর্ষ।" },
  { c: "এই বল নির্ভর করে শুধু বস্তু দুটির ভর আর তাদের দূরত্বের উপর।" },
  { c: "মাঝখানে বাতাস থাক বা পানি, বল একই থাকে।" }
], function (t, S) {
  let s = bg2(), u = '';
  const b0 = t >= S.A(1) ? 0.85 : 1, b1 = t >= S.A(2) ? 0.85 : 1;
  u += fpanel(160, 150, 1600, 380, 1);
  u += `<div class="abs" style="left:220px;width:1480px;top:185px;color:#fff;font-weight:700;font-size:50px;line-height:1.5">` +
    `<span style="opacity:${(S.P(0, 0, 0.1) * b0).toFixed(2)}">মহাবিশ্বের যেকোনো দুটি বস্তুর মধ্যে যে আকর্ষণ বল, তাকে ${cqG('মহাকর্ষ বল', 'F')} বলে।</span> ` +
    `<span style="opacity:${(t >= S.A(1) ? S.P(1, 0, 0.15) * b1 : 0).toFixed(2)}">এই আকর্ষণই ${cqG('মহাকর্ষ', 'F')}।</span><br>` +
    `<span style="opacity:${(t >= S.A(2) ? S.P(2, 0, 0.15) : 0).toFixed(2)}">বল নির্ভর করে: ${cqG('ভর', 'm')} আর ${cqG('দূরত্ব', 'd')}</span></div>`;
  if (t >= S.A(3)) { const o = S.P(3, 0, 0.12);
    [[520, 'বাতাসে', false], [1400, 'পানিতে', true]].forEach(([cx, nm, w]) => {
      s += `<g opacity="${o.toFixed(2)}"><rect x="${cx - 380}" y="600" width="760" height="330" rx="30" fill="${w ? '#1e5a8f' : '#1b2b5c'}" stroke="#33488c" stroke-width="4"/></g>`;
      s += mass2D(cx - 200, 770, 70, 'm₁', 'm', o) + mass2D(cx + 200, 770, 70, 'm₂', 'm', o);
      s += farrow(cx - 120, 770, cx - 20, 770, o) + farrow(cx + 120, 770, cx + 20, 770, o);
      u += labK(cx, 650, nm, 'w', o, 44); });
    u += labK(960, 560, 'মাধ্যম বদলালেও বল একই', 'p', S.P(3, 0.4, 0.55), 46); }
  return { svg: s, ui: u };
});
