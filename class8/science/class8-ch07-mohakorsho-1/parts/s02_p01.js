/* ২ক: a question first, then the story: Newton saw an apple fall (named only); in the yard a ripe mango falls from the crown that
   comes in from the right edge (zones851b), s = ½gt² from its branch. A pink arrow: the Earth pulls it down. */
part('s02_p01', { scene: 2, label: '২ক', first: true, title: "শুধু কি পৃথিবীই টানে?",
  screen: "প্রশ্ন-কার্ড: শুধু কি পৃথিবীই টানে? থামা। গ্রামের উঠান, ডান কিনার থেকে আমগাছের মাথা; পাকা আম বোঁটা ছেড়ে সোজা নিচে পড়ে (s = ½gt²)। আমের উপর নিচের দিকে গোলাপি তীর 'পৃথিবীর টান'। লেবেল: উপরে বা পাশে নয়, নিচেই।" }, [
  { c: "শুধু কি পৃথিবীই টানে? নাকি সব জিনিসই একে অপরকে টানে?", d: 6 },
  { c: "একটা গল্প শোনো। বিজ্ঞানী নিউটন একদিন বাগানে বসে দেখলেন, গাছ থেকে একটা আপেল পড়ল।" },
  { c: "তোমার উঠানেও গাছ থেকে পাকা আম পড়ে। আম নিচেই পড়ে, উপরে বা পাশে যায় না।" },
  { c: "নিউটন ভাবলেন, পৃথিবী ফলটাকে নিজের দিকে টানে। আর এই টান শুধু পৃথিবীর নয়।" }
], function (t, S) {
  let s = '', u = '';
  if (t < S.A(1)) { u += card(`<div style="font-size:60px">শুধু কি পৃথিবীই টানে?<br>নাকি সব জিনিসই একে অপরকে টানে?</div>`, S.P(0, 0, 0.1), 1, 330, 1400, 60); return { svg: bg2(), ui: u }; }
  const tf = Math.max(0, t - S.A(2) - 0.5);
  const cam = W3.mix(CV85B.vil([4.0, 1.6, 7.4], [5.2, 1.9, 1], 50), CV85B.vil([4.3, 1.5, 6.6], [5.3, 1.75, 1], 52), ease(S.P(1, 0, 1)));
  const P = W3.frame({ cam, v85b: { branch: { ripe: true, drop: true, fall: tf } } });
  const m = new THREE.Vector3(); V85B.mgRipe.getWorldPosition(m);
  const [mx, my] = P(m.x, m.y, m.z);
  if (t >= S.A(1) || true) { const o = 1; s += `<circle cx="${F(mx)}" cy="${F(my)}" r="40" fill="none" stroke="${Y}" stroke-width="6" opacity="${o}"/>`; }
  if (t >= S.A(2)) { const o = S.P(2, 0.02, 0.12), yy = Math.min(my, 800); s += farrow(mx - 80, yy - 90, mx - 80, yy + 50, o); u += labK(mx - 310, yy - 20, 'পৃথিবীর টান', 'p', o, 44); }
  if (t >= S.A(2)) u += labK(560, 260, 'উপরে বা পাশে নয়, নিচেই', 'w', S.P(2, 0.55, 0.7), 44);
  return { gl: true, svg: s, ui: u };
});
