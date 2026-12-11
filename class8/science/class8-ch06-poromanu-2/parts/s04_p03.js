/* ৪গ: the book's words (a full last orbit = inert), term card নিষ্ক্রিয়; every atom wants to be stable: it takes, gives or shares
   electrons (three small arrow signs). The answer to the first part of the opening question, said in full. */
part('s04_p03', { scene: 4, label: '৪গ', last: true, title: "পরমাণু জোড়া লাগে কেন?",
  screen: "নেভি পর্দা, বাঁয়ে ছোট হিলিয়াম (পূর্ণ বলয় উজ্জ্বল)। টার্ম কার্ড \"নিষ্ক্রিয় / Inert\"। তারপর লেখা: প্রতিটি পরমাণু স্থিতিশীল থাকতে চায়। তিনটি সমান কার্ড তীর-চিহ্নসহ: গ্রহণ (ইলেকট্রন ভেতরে আসে), বর্জন (বেরিয়ে যায়), ভাগাভাগি (দুই পরমাণুর মাঝে)। শেষে প্রশ্ন-কার্ড: পরমাণুরা জোড়া লাগে কেন? উত্তর হলুদে: শেষ কক্ষপথ পূর্ণ করে স্থিতিশীল হতে।" }, [  { c: "যার শেষ কক্ষপথ পূর্ণ, সে সহজে অন্যের সঙ্গে মেশে না। সে নিষ্ক্রিয়।" },
  { c: "প্রতিটি পরমাণুই স্থিতিশীল থাকতে চায়। তাই সে ইলেকট্রন নেয়, দেয়, বা ভাগাভাগি করে।" },
  { c: "তাহলে পরমাণুরা জোড়া লাগে কেন? শেষ কক্ষপথ পূর্ণ করে স্থিতিশীল হতে।" },
  { c: "হিলিয়ামের তো আগেই পূর্ণ, তাই তার জোড়া লাগার দরকার নেই।" }
], function (t, S) {
  let s = bg2() + defs71(), u = '';
  const ph = t * 0.5, top = t < S.A(1);
  if (top) { s += batom(960, 450, { s: 'He', sh: [2], R: [150], r0: 50, re: 20, ph, hi: 0 }, 1); u += labK(960, 240, 'শেষ কক্ষপথ পূর্ণ', 'g', S.P(0, 0.1, 0.25), 46);
    u += termCardW('নিষ্ক্রিয়', 'Inert', S.P(0, 0.45, 0.6), 1, 960, 860, 0.85); }
  if (t >= S.A(1) && t < S.A(2) + 0.5) {
    u += labK(960, 170, 'প্রতিটি পরমাণু স্থিতিশীল থাকতে চায়', 'y', S.P(1, 0, 0.12), 50);
    const C = [['গ্রহণ', 'ইলেকট্রন নেয়', 1], ['বর্জন', 'ইলেকট্রন দেয়', -1], ['ভাগাভাগি', 'দুজনে মিলে', 0]];
    C.forEach(([a, b, dir], i) => { const o = S.P(1, 0.3 + i * 0.15, 0.4 + i * 0.15), x = 360 + i * 600;
      /* the picture inside the card, as an inline svg (cards are HTML, above the svg layer); 440 x 220, centre (220, 110) */
      let g = '';
      if (dir !== 0) { const k = (t * 0.6 + i * 0.3) % 1, ex = dir > 0 ? 350 - 130 * k : 220 + 130 * k;
        g += `<circle cx="150" cy="110" r="70" fill="${C82.nuc}" stroke="#fff" stroke-width="4"/><line x1="230" y1="110" x2="400" y2="110" stroke="${C82.e}" stroke-width="8" stroke-dasharray="14 10"/>` +
          `<polygon points="${dir > 0 ? '228,110 250,96 250,124' : '408,110 386,96 386,124'}" fill="${C82.e}"/>` + el2(ex, 110, 22, 1); }
      else g += `<circle cx="135" cy="110" r="66" fill="${C82.nuc}" stroke="#fff" stroke-width="4"/><circle cx="305" cy="110" r="66" fill="${C82.nuc}" stroke="#fff" stroke-width="4"/>` + el2(220, 88, 20, 1) + el2(220, 132, 20, 1);
      u += caseK(x - 250, 300, 500, 480, BN(i + 1), a, b + `<div style="margin-top:20px"><svg width="440" height="220">${g}</svg></div>`, Y, o, 1); });
  }
  if (t >= S.A(2) + 0.5) {
    s += batom(330, 600, { s: 'He', sh: [2], R: [120], r0: 44, re: 18, ph, hi: t >= S.A(3) ? 0 : -1 }, t >= S.A(3) ? 1 : 0.5);
    u += card(`<div style="font-size:54px;line-height:1.4">পরমাণুরা জোড়া লাগে কেন?<br><span style="color:#b8860b">শেষ কক্ষপথ পূর্ণ করে স্থিতিশীল হতে।</span></div>`, S.P(2, 0.15, 0.3), 1, 300, 1150, 54).replace('left:0;width:1920px', 'left:600px;width:1260px');
    if (t >= S.A(3)) u += labK(1230, 760, 'হিলিয়াম: আগেই পূর্ণ, দরকার নেই', 'g', S.P(3, 0.3, 0.45), 46);
  }
  return { svg: s, ui: u };
});
