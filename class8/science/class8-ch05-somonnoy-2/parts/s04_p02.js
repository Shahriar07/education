/* ৪খ: why: the skin cell has a centriole (yellow, glowing), the neuron's cell body has none (an empty dashed place). So the neuron does not
   divide: green tick on the right statement. Care for the brain and nerves. */
part('s04_p02', { scene: 4, label: '৪খ', last: true, title: "নিউরনে সেন্ট্রিওল নেই",
  screen: "একই দুটি ফ্রেম। চামড়ার কোষে ছোট হলুদ অংশ জ্বলে, লেবেল 'সেন্ট্রিওল'। নিউরনের কোষদেহে সেই জায়গা ফাঁকা (ড্যাশ দাগের বৃত্ত), লেবেল 'সেন্ট্রিওল নেই'। নিচে কার্ড: 'নিউরন বিভাজিত হয় না', সবুজ টিক। শেষে হলুদ লেবেল: মস্তিষ্ক আর স্নায়ুর যত্ন নাও।" }, [
  { c: "কেন? চামড়ার কোষে সেন্ট্রিওল নামে একটা ছোট অংশ আছে। কোষ ভাগ হতে এটা লাগে।" },
  { c: "নিউরনের কোষদেহে সেন্ট্রিওল থাকে না। তাই নিউরন বিভাজিত হয় না।" },
  { c: "তাই মস্তিষ্ক আর স্নায়ুর যত্ন নিতে হয়।" }
], function (t, S) {
  let s = bg2(), u = '';
  { const f = picFrame(500, 450, 760, 460, 'চামড়ার কোষ', 1); s += f.s; u += f.u; s += cellA(500, 450, 160, 1, S.P(0, 0.3, 0.45));
    const l = ptLab(500 + 160 * 0.46, 450 - 160 * 0.32, 760, 270, 'সেন্ট্রিওল', 'y', S.P(0, 0.4, 0.55), 46); s += l.s; u += l.u; }
  if (t >= S.A(1)) { const f = picFrame(1420, 450, 760, 460, 'নিউরন', 1); s += f.s; u += f.u;
    s += neuronV(1420, 340, 0.6, 1, { body: 1 }, 330);
    const o = S.P(1, 0.1, 0.25); s += `<circle cx="1470" cy="315" r="20" fill="none" stroke="${Y}" stroke-width="5" stroke-dasharray="7 8" opacity="${o.toFixed(2)}"/>`;
    const l = ptLab(1470, 315, 1650, 250, 'সেন্ট্রিওল নেই', 'r', o, 44); s += l.s; u += l.u;
    u += `<div class="abs" style="left:560px;top:830px;width:800px;opacity:${(S.P(1, 0.45, 0.6) * (t >= S.A(2) ? 0.55 : 1)).toFixed(2)}"><div style="background:#1b2b5c;border:5px solid #7CE38B;border-radius:30px;padding:20px 30px 14px;text-align:center;color:#fff;font-weight:700;font-size:52px">নিউরন বিভাজিত হয় না</div></div>`;
    s += tickBig(1420, 880, S.P(1, 0.6, 0.75)); }
  if (t >= S.A(2)) u += labK(960, 165, 'মস্তিষ্ক আর স্নায়ুর যত্ন নাও', 'y', S.P(2, 0.1, 0.25), 50);
  return { svg: s, ui: u };
});
