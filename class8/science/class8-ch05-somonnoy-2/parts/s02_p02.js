/* ২খ: news from outside, the body answers. City: the exam result on a phone on the study table (Q8.DT). Village: a letter on the table
   of the village room (Q8.VR). Then the name: স্নায়ুতন্ত্র. No person is drawn (the book's crying and joy, by these two). */
part('s02_p02', { scene: 2, label: '২খ', title: "খবর আসে, শরীর সাড়া দেয়",
  screen: "শহরের পড়ার টেবিল, ক্যামেরা কাছে যায়: ফোনে পরীক্ষার ফল 'অভিনন্দন! A+'; লেবেল 'খুশি'। তারপর গ্রামের ঘরের টেবিলে খোলা চিঠি: 'আমার দাদু খুব অসুস্থ'; লেবেল 'মন খারাপ'। তারপর দুটি কার্ড: 'বাইরের খবর' (পরীক্ষার ফল, বন্ধুর চিঠি) থেকে হলুদ তীর 'শরীরের সাড়া' (খুশি, মন খারাপ)। টার্ম কার্ড: স্নায়ুতন্ত্র / Nervous system।" }, [
  { c: "শহরে তুমি ফোনে পরীক্ষার ফল দেখলে। এ প্লাস! মন খুশিতে ভরে গেল।" },
  { c: "গ্রামে বন্ধুর চিঠি এল। তার দাদু খুব অসুস্থ। পড়ে তোমার মন খারাপ হলো।" },
  { c: "খবর আসে বাইরে থেকে, আর শরীর তাতে সাড়া দেয়। এই কাজ যে তন্ত্র করে, তার নাম স্নায়ুতন্ত্র।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(2)) {
    const city = t < S.A(1);
    const k = city ? ease(S.P(0, 0.05, 0.5)) : ease(S.P(1, 0.05, 0.5));
    const cam = city ? CV852.table(k) : CV852.village(k);
    W3.frame({ cam, sun: city ? [-6, 20, 14] : [-18, 30, 20], v81: city ? { dt: { paper: 'none', grains: [] } } : { vr: { tip: 0, fill: 0 } }, v852: city ? { phone: true } : { letter: true } });
    if (city) u += labK(1380, 330, 'খুশি', 'g', S.P(0, 0.6, 0.72), 54);
    else u += labK(1380, 330, 'মন খারাপ', 'b', S.P(1, 0.6, 0.72), 54);
    return { gl: true, svg: s, ui: u };
  }
  s += bg2();
  const a = S.P(2, 0.05, 0.25), b = S.P(2, 0.22, 0.4);
  { const f = picFrame(470, 380, 620, 330, '', 1); s += f.s; u += labK(470, 290, 'বাইরের খবর', 'b', 1, 52) + labK(470, 400, 'পরীক্ষার ফল', 'w', 1, 44) + labK(470, 480, 'বন্ধুর চিঠি', 'w', 1, 44); }
  { const f = picFrame(1450, 380, 620, 330, '', b); s += f.s; u += labK(1450, 290, 'শরীরের সাড়া', 'p', b, 52) + labK(1450, 400, 'খুশি', 'w', b, 44) + labK(1450, 480, 'মন খারাপ', 'w', b, 44); }
  s += arrow2(800, 380, 1120, 380, a, Y);
  u += termK('স্নায়ুতন্ত্র', 'Nervous system', S.P(2, 0.62, 0.75), 1, 960, 790, 0.9);
  return { svg: s, ui: u };
});
