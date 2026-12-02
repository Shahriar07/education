/* ৯খ: ভেবে বলো: three questions; the last is the book's (সৃজনশীল ১খ, সংক্ষিপ্ত ১) with a hint only */
part('s09_p02', { scene: 9, label: '৯খ', title: "ভেবে বলো",
  screen: "ব্যানার ভেবে বলো; তিনটি প্রশ্ন-কার্ড একে একে; তৃতীয়টির নিচে ছোট হিন্ট: রশির দুই মাপ, ১৬ আর ১৭ হাত।" }, [
  { c: "ভেবে বলো। এক, মনগড়া ব্যাখ্যা কেন বিজ্ঞান নয়?" },
  { c: "দুই, বরফের পরীক্ষায় চলক কোনটি?" },
  { c: "তিন, সঠিক পরিমাপ কেন দরকার? একটা সূত্র: রশির দুই মাপ, ষোলো আর সতেরো হাত, মনে করো।" }
], function (t, S) {
  let s = bg(NAVY), u = banner('ভেবে বলো', S.P(0, 0, 0.1), 1, 110);
  ['মনগড়া ব্যাখ্যা কেন বিজ্ঞান নয়?', 'বরফের পরীক্ষায় চলক কোনটি?', 'সঠিক পরিমাপ কেন দরকার?'].forEach((w, i) => { const p = S.P(i, 0.1, 0.3); if (p <= 0) return;
    u += `<div class="abs" style="left:310px;top:${290 + i * 175}px;width:1300px;opacity:${cl(p * 3).toFixed(2)}"><div class="qcard" style="font-size:56px;padding:26px 34px 18px;text-align:left">${BN(i + 1)}. ${w}</div></div>`; });
  if (t >= S.A(2)) u += `<div class="abs" style="left:0;width:1920px;top:820px;text-align:center;color:${Y};font-size:46px;font-weight:700;opacity:${S.P(2, 0.45, 0.6).toFixed(2)}">সূত্র: রশির দুই মাপ, ১৬ আর ১৭ হাত</div>`;
  return { svg: s, ui: u };
});
