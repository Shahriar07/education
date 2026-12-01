/* ৪ক: the wrong belief, played out. A table clock on the dressing table faces the mirror; you see its image. "Many think the
   image is a picture on the glass": a flat picture of the clock appears on the glass, over the image. Then the clock is
   moved back, from 20 cm to 40 cm in front of the glass: the real image goes deeper behind the glass (to 40 cm) and looks
   smaller, but the picture on the glass stays where it was. They no longer match: red cross. */
function mrDecalFor(P, cz) {
  /* where the image of the clock's centre at cz is seen on the glass from your eye: the line from the eye to the image
     meets the glass (z = 0) at k = ez / (ez + cz); the picture's radius on the glass is r × k */
  const e = C9E.eye().pos, c = [MR.X + MR.CLOCK.x, MR.TOP + MR.CLOCK.r + 0.022, -cz], k = e[2] / (e[2] - c[2]);
  return { x: e[0] + (c[0] - e[0]) * k, y: e[1] + (c[1] - e[1]) * k, r: MR.CLOCK.r * k };
}
part('s04_p01', { scene: 4, label: '৪ক', first: true, title: "ভুল ধারণা: প্রতিবিম্ব কি কাচের গায়ে?",
  screen: "3D শোবার ঘর, ড্রেসিং টেবিলের আয়না; টেবিলে একটা টেবিল ঘড়ি আয়নার দিকে মুখ করে, আয়নায় তার মুখ দেখা যায়। প্রশ্ন, বিরতি। \"অনেকে ভাবে...\": কাচের গায়ে ঘড়ির একটা চ্যাপ্টা ছবি বসে যায়। ঘড়িটা আয়না থেকে পিছিয়ে যায় (২০ থেকে ৪০ সেমি): আয়নার ভেতরের ঘড়ি দূরে সরে ছোট হয়, কিন্তু কাচের ছবিটা একই জায়গায়: মেলে না, লাল ক্রস।" }, [
  { c: "ড্রেসিং টেবিলের আয়নায় টেবিল ঘড়িটা দেখছ। প্রতিবিম্বটা আসলে কোথায়? একটু ভাবো।", d: 7.0 },
  { c: "অনেকে ভাবে, প্রতিবিম্ব আয়নার কাচের গায়ে আঁকা একটা ছবি।" },
  { c: "তাহলে ঘড়িটা পিছিয়ে নিলেও কাচের ছবিটা একই থাকার কথা। কিন্তু দেখো, আয়নার ঘড়িটা ভেতরের দিকে সরে গেল!", d: 8.6 }
], function (t, S) {
  const cz = 0.2 + 0.2 * ease(S.P(2, 0.25, 0.6)), dec = mrDecalFor(null, 0.2);
  const P = W3.frame({ cam: C9E.eye(), t, sunK: 0, dim: 0.3, mr: { clockZ: cz, decal: t >= S.A(1) ? Object.assign({ o: S.P(1, 0.2, 0.4) }, dec) : null } });
  let s = '', u = '';
  { const [x, y] = P(MR.X + MR.CLOCK.x, MR.TOP + 0.2, cz); u += lab(x + 80, y + 120, 'ঘড়ি', 'name', S.P(0, 0.1, 0.25)); }
  { const [x, y] = P(dec.x, dec.y + 0.16, 0.005); u += lab(x, y - 30, 'কাচের গায়ে ছবি?', 'name', S.P(1, 0.4, 0.55)); }
  s += cross(1500, 300, 70, S.P(2, 0.7, 0.85));
  return { gl: true, svg: s, ui: u };
});
