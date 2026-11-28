"""The open hand (2026-11-28): a right hand held up, fingers straight and spread, the thumb out to the side, as a
hand raised in front of a mirror (chapter 9 video 2, part 4গ) or held behind the glass of চিত্র ৯.৮ (part 5চ).
Fitted to a photo of real hands sent by the user (a right hand seen from the palm, a left hand seen from the back):
the finger spreads, the thumb's direction and bend are searched (coordinate descent) until the outline of the model
(skin off, the bones' blocks, above the wrist) matches the outline of the hands in the photo, each view with its own
scale, turn and shift. The left hand's back is compared with the mirrored model, since a left hand is a mirrored
right hand. The photo is only read, never stored in the project; overlays and mismatch maps go to the given folder.
  open.json: the fitted angles, the outline match (IoU) of each view, the index fingertip in hand coordinates (mm).
Run: python make_open.py fit <photo> <out folder> [palm box u0 v0 u1 v1] [back box u0 v0 u1 v1]
     python make_open.py show <photo> <out folder>       overlays and the old (push) and new hand side by side
make_meshes.py open builds mesh_open.js from open.json."""
import sys, json, base64, pathlib
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).parent

# JS run inside hand3d.html: builds the open pose from PARAMS and leaves it in the scene (also used by make_meshes.py)
JS = r"""
(which) => {
const T3 = THREE, V3 = HAND.V, K = 0.85, D = Math.PI / 180, Q = PARAMS;
const tdir = [-Math.sin(Q.ta * D) * Math.cos(Q.tb * D), Math.cos(Q.ta * D) * Math.cos(Q.tb * D), -Math.sin(Q.tb * D)];
const up0 = V3(-Math.sin(Q.tc * D), 0, Math.cos(Q.tc * D)), dv = V3(...tdir), tup = up0.sub(dv.clone().multiplyScalar(up0.dot(dv))).normalize().toArray();
Object.assign(POSE, { size: K, shape: { wid: 1.14 }, arm: { w: 1.0, flat: 0.74, taper: 1.1 }, pen: { tip: [400, 400, 400], web: [400, 450, 400], roll: 0 },
  wrist: { ext: Q.ext, dev: Q.dev }, index: { abd: Q.ai, flex: [Q.f1, Q.f2, 2] }, middle: { abd: Q.am, flex: [Q.f1, Q.f2, 2] },
  ring: { abd: Q.ar, flex: [Q.f1, Q.f2 + 1, 2] }, little: { abd: Q.al, flex: [Q.f1, Q.f2 + 2, 3] }, thumb: { dir: tdir, up: tup, flex: [Q.tf, Q.tf2] } });
while (scene.children.length) scene.remove(scene.children[0]);
scene.add(new T3.HemisphereLight(0xffffff, 0x6e5f56, 0.75), key, key.target, fill, fill.target);
const b2 = HAND.build(POSE); b2.arm.children[1].scale.y = 150 / 1275; scene.add(b2.hand);
if (which !== 'blocks') SKIN3D.apply(b2, POSE, HAND.M);
b2.hand.traverse(o => o.layers.set(0)); b2.hand.updateMatrixWorld(true);
window.ANCHOR3 = [0, 72 * K, -14 * K];   // the middle of the palm's surface, as the push pose
window.OPEN_BUILT = b2;
return true;
}
"""

FIT = r"""
async (a) => {
const T3 = THREE, img = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = a.photo; });
const W = img.width, H = img.height, pc = document.createElement('canvas'); pc.width = W; pc.height = H;
const pg = pc.getContext('2d'); pg.drawImage(img, 0, 0); const pd = pg.getImageData(0, 0, W, H).data;
const skin = i => { const r = pd[4 * i], g = pd[4 * i + 1], b = pd[4 * i + 2]; return r - b > 28 && r > 90 ? 1 : 0; };
const PM = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) PM[i] = skin(i);
/* the model's outline: a 240 x 240 orthographic picture, 1 px = 1 mm, centred on the hand (0, 95) */
const R2 = new T3.WebGLRenderer({ alpha: true, antialias: false, preserveDrawingBuffer: true }); R2.setSize(240, 240); R2.setClearColor(0, 0);
const oc = document.createElement('canvas'); oc.width = oc.height = 240; const og = oc.getContext('2d');
const cams = {};
for (const v of ['palm', 'back']) { const c = new T3.OrthographicCamera(-120, 120, 120, -120, 1, 4000); c.position.set(0, 95, v === 'palm' ? -1500 : 1500); c.up.set(0, 1, 0); c.lookAt(0, 95, 0); c.updateMatrixWorld(true); cams[v] = c; }
const build = new Function('which', 'PARAMS', 'return (' + a.js + ')(which)');
let cacheKey = null, masks = null;
const KEYS = ['ai', 'am', 'ar', 'al', 'ta', 'tb', 'tc', 'tf', 'tf2', 'f1', 'f2', 'ext', 'dev'];
function render(q, mode) {
  const k = KEYS.map(n => q[n].toFixed(3)).join(',') + mode; if (k === cacheKey) return masks;
  if (window.OPEN_BUILT) window.OPEN_BUILT.hand.traverse(o => { if (o.geometry) o.geometry.dispose(); });
  build(mode, q); scene.traverse(o => { if (o.isLight) o.layers.enableAll(); });
  masks = {};
  for (const v of ['palm', 'back']) { R2.clear(); R2.render(scene, cams[v]); og.clearRect(0, 0, 240, 240); og.drawImage(R2.domElement, 0, 0);
    const d = og.getImageData(0, 0, 240, 240).data, m = new Uint8Array(240 * 240); for (let i = 0; i < m.length; i++) m[i] = d[4 * i + 3] > 128 ? 1 : 0; masks[v] = m; }
  cacheKey = k; return masks;
}
/* photo pixel (u, v) -> the model picture: the picture's own right/up coordinates (px, py) in mm, by the view's
   scale s, turn th (degrees) and wrist point (u0, v0); the back view is compared mirrored (a left hand) */
function score(q, mode, detail) {
  const M = render(q, mode); let tot = 0; const out = {};
  for (const v of ['palm', 'back']) {
    const b = a.box[v], s = q[v + 's'], th = q[v + 't'] * Math.PI / 180, u0 = q[v + 'u'], v0 = q[v + 'v'], cs = Math.cos(th), sn = Math.sin(th);
    let I = 0, U = 0; const map = detail ? [] : null;
    for (let v_ = b[1]; v_ < b[3]; v_++) for (let u = b[0]; u < b[2]; u++) {
      const rx = (u - u0) / s, ry = (v0 - v_) / s, px = cs * rx + sn * ry, py = -sn * rx + cs * ry;
      if (py < 8) continue;
      const c = Math.round(v === 'palm' ? 120 + px : 120 - px), r = Math.round(215 - py);
      const m = c >= 0 && c < 240 && r >= 0 && r < 240 ? M[v][r * 240 + c] : 0, p = PM[v_ * W + u];
      if (m && p) I++; if (m || p) U++;
      if (map) map.push(m * 2 + p);
    }
    out[v] = { iou: I / U, map }; tot += I / U;
  }
  return detail ? out : tot / 2;
}
let q = Object.assign({}, a.start), best = score(q, 'blocks');
const steps0 = { ai: 4, am: 4, ar: 4, al: 4, ta: 6, tb: 6, tc: 10, tf: 6, tf2: 6, f1: 3, f2: 3, ext: 4, dev: 4,
  palms: 0.05, palmt: 3, palmu: 3, palmv: 3, backs: 0.05, backt: 3, backu: 3, backv: 3 };
const steps = {}; for (const k in steps0) if (!a.free || a.free.includes(k)) steps[k] = steps0[k];
const lim = { ai: [-5, 25], am: [-10, 10], ar: [-25, 5], al: [-45, 0], ta: [10, 80], tb: [-20, 50], tc: [-40, 60], tf: [-10, 30], tf2: [-10, 30], f1: [-15, 15], f2: [-10, 20], ext: [-25, 25], dev: [-20, 20] };
let scale = 1;
for (let round = 0; round < 9; round++) {
  let improved = true, guard = 0;
  while (improved && guard++ < 8) { improved = false;
    for (const k in steps) for (const sg of [1, -1]) {
      const t = Object.assign({}, q); t[k] += sg * steps[k] * scale; if (lim[k]) t[k] = Math.max(lim[k][0], Math.min(lim[k][1], t[k]));
      const f = score(t, 'blocks'); if (f > best + 1e-5) { best = f; q = t; improved = true; } } }
  scale /= 2;
}
const blocks = score(q, 'blocks', true), skinned = score(q, 'skin', true);
return { q, iouBlocks: { palm: blocks.palm.iou, back: blocks.back.iou }, iouSkin: { palm: skinned.palm.iou, back: skinned.back.iou } };
}
"""

SHOW = r"""
async (a) => {
const T3 = THREE, img = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = a.photo; });
const build = new Function('which', 'PARAMS', 'return (' + a.js + ')(which)');
const R2 = new T3.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); R2.setSize(720, 720); R2.setClearColor(0, 0);
const cam = v => { const c = new T3.OrthographicCamera(-120, 120, 120, -120, 1, 4000); c.position.set(0, 95, v === 'palm' ? -1500 : 1500); c.up.set(0, 1, 0); c.lookAt(0, 95, 0); c.updateMatrixWorld(true);
  const r = new T3.Vector3().setFromMatrixColumn(c.matrixWorld, 0), u = new T3.Vector3().setFromMatrixColumn(c.matrixWorld, 1), b = new T3.Vector3().setFromMatrixColumn(c.matrixWorld, 2);
  key.position.set(0, 95, 0).addScaledVector(r, -0.6).addScaledVector(u, 0.8).addScaledVector(b, 0.9); key.target.position.set(0, 95, 0); key.target.updateMatrixWorld();
  fill.position.set(0, 95, 0).addScaledVector(r, 0.9).addScaledVector(u, -0.3).addScaledVector(b, 0.5); fill.target.position.set(0, 95, 0); fill.target.updateMatrixWorld(); return c; };
const shots = {};
const shot = (q, v) => { build('skin', q); scene.traverse(o => { if (o.isLight) o.layers.enableAll(); }); R2.clear(); R2.render(scene, cam(v)); return R2.domElement.toDataURL(); };
for (const v of ['palm', 'back']) { shots['new_' + v] = shot(a.q, v); shots['old_' + v] = a.old ? shot(a.old, v) : null; }
/* the overlay: the photo, and over it the model at the fitted place, half transparent; and the mismatch map */
const out = {};
for (const v of ['palm', 'back']) {
  const q = a.q, s = q[v + 's'], th = q[v + 't'], u0 = q[v + 'u'], v0 = q[v + 'v'], Z = 4, b = a.box[v];
  const cv = document.createElement('canvas'); cv.width = (b[2] - b[0]) * Z; cv.height = (b[3] - b[1]) * Z; const g = cv.getContext('2d');
  g.drawImage(img, b[0], b[1], b[2] - b[0], b[3] - b[1], 0, 0, cv.width, cv.height);
  const m = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = shots['new_' + v]; });
  g.save(); g.translate((u0 - b[0]) * Z, (v0 - b[1]) * Z); g.rotate(-th * Math.PI / 180); if (v === 'back') g.scale(-1, 1);
  g.globalAlpha = 0.55; const k = s * Z * 240 / 720;   // 720 px picture = 240 mm
  g.drawImage(m, -360 * k, -(215 - 0) * 3 * k, 720 * k, 720 * k); g.restore();
  out[v] = cv.toDataURL();
}
return { shots, overlay: out };
}
"""

LAND = r"""
async (a) => {
/* each finger's direction in the palm view (knuckle -> tip, and the thumb's base -> tip), in degrees from the palm's
   axis (wrist -> middle knuckle), positive towards the thumb; solved to the angles measured on the photo */
const build = new Function('which', 'PARAMS', 'return (' + a.js + ')(which)'), D = 180 / Math.PI, V = THREE.Vector3;
const KS = ['index', 'middle', 'ring', 'little', 'thumb'];
function meas(q) { build('blocks', q); const B = window.OPEN_BUILT; B.hand.updateMatrixWorld(true); const o = {};
  for (const k of KS) { const f = B.F[k], b = new V().setFromMatrixPosition(f.j1.matrixWorld), t = new V(0, f.L[2], 0).applyMatrix4(f.j3.matrixWorld);
    o[k] = Math.atan2(-(t.x - b.x), t.y - b.y) * D; o[k + '_tip'] = t.toArray(); }
  return o; }
const err = q => { const m = meas(q); let e = 0; for (const k of KS) e += (m[k] - a.target[k]) ** 2; return e; };
let q = Object.assign({}, a.start), best = err(q), st = 8;
const keys = ['ai', 'am', 'ar', 'al', 'ta'];
while (st > 0.1) { let imp = false; for (const k of keys) for (const sg of [1, -1]) { const t = Object.assign({}, q); t[k] += sg * st; const e = err(t); if (e < best - 1e-6) { best = e; q = t; imp = true; } } if (!imp) st /= 2; }
const m = meas(q);
return { q, err: Math.sqrt(best / KS.length), model: Object.fromEntries(KS.map(k => [k, +m[k].toFixed(1)])), indexTip: m.index_tip };
}
"""

# measured on the user's photo (2026-11-28), the right hand seen from the palm, in photo pixels: the wrist centre,
# each finger's knuckle (where it leaves the palm) and tip, the thumb's base and tip
PHOTO_PALM = {"wrist": (102, 190), "index": ((112, 118), (119, 63)), "middle": ((96, 114), (88, 55)), "ring": ((80, 118), (68, 63)),
              "little": ((66, 132), (40, 95)), "thumb": ((125, 170), (168, 125))}


def targets(L):
    import math
    ang = lambda b, t: math.degrees(math.atan2(t[0] - b[0], -(t[1] - b[1])))   # from straight up, positive to the right (the thumb side)
    axis = ang(L["wrist"], L["middle"][0])
    return {k: round(ang(*L[k]) - axis, 1) for k in ("index", "middle", "ring", "little", "thumb")}


START = {"ai": 10, "am": -1, "ar": -9, "al": -30, "ta": 50, "tb": 10, "tc": 20, "tf": 5, "tf2": 5, "f1": -3, "f2": 4, "ext": 0, "dev": 0}
OLD_PUSH = {"ai": 6, "am": 1, "ar": -4, "al": -10, "ta": 46, "tb": -3, "tc": 17, "tf": 2, "tf2": 4, "f1": -4, "f2": 5, "ext": 0, "dev": 0}


def page(b):
    pg = b.new_page(viewport={"width": 1600, "height": 1200}); pg.set_default_timeout(0); pg.on("pageerror", lambda e: print("ERR", e))
    pg.goto((HERE / "hand3d.html").as_uri(), timeout=0); pg.wait_for_function("window.READY === true", timeout=0)
    return pg


def data_url(path):
    p = pathlib.Path(path); mime = {".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg"}[p.suffix.lower()]
    return f"data:{mime};base64," + base64.b64encode(p.read_bytes()).decode()


def save_png(url, path): pathlib.Path(path).write_bytes(base64.b64decode(url.split(",", 1)[1]))


if __name__ == "__main__":
    cmd, photo, out = sys.argv[1], sys.argv[2], pathlib.Path(sys.argv[3]); out.mkdir(parents=True, exist_ok=True)
    nums = [int(x) for x in sys.argv[4:]]
    box = {"palm": nums[0:4] or [15, 40, 190, 258], "back": nums[4:8] or [200, 40, 372, 258]}
    js = JS.replace("PARAMS", "PARAMS")   # PARAMS is the second argument of the built function
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome", args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        pg = page(b)
        if cmd == "approved":
            # the user looked at the sheet (2026-11-28) and chose the push pose's fingers and thumb with the wrist straight
            q = dict(OLD_PUSH, palms=1.0, palmt=-4, palmu=102, palmv=200, backs=1.0, backt=8, backu=272, backv=200)
            free = ["palms", "palmt", "palmu", "palmv", "backs", "backt", "backu", "backv"]
            f = pg.evaluate(FIT, {"photo": data_url(photo), "js": js, "box": box, "start": q, "free": free})
            res = {"params": {k: round(v, 2) for k, v in f["q"].items()}, "iouBlocks": f["iouBlocks"], "iouSkin": f["iouSkin"], "box": box,
                   "fitted": "2026-11-28: the push pose's fingers and thumb, wrist straight, chosen by the user beside the photo (raised right palm, left back); outlines checked"}
            (HERE / "open.json").write_text(json.dumps(res, indent=1), encoding="utf-8"); print(json.dumps(res["iouSkin"]))
        elif cmd == "landmarks":
            tg = targets(PHOTO_PALM); print("photo angles", tg)
            start = dict(START, f1=-3, f2=3, tb=10, tc=20, tf=5, tf2=5)
            r = pg.evaluate(LAND, {"js": js, "target": tg, "start": start})
            print("model angles", r["model"], "rms error", round(r["err"], 2), "deg")
            q = dict(r["q"], palms=1.0, palmt=-4, palmu=102, palmv=200, backs=1.0, backt=8, backu=272, backv=200)
            free = ["palms", "palmt", "palmu", "palmv", "backs", "backt", "backu", "backv"]   # the pose stays; only each view's place is fitted
            f = pg.evaluate(FIT, {"photo": data_url(photo), "js": js, "box": box, "start": q, "free": free})
            res = {"params": {k: round(v, 2) for k, v in f["q"].items()}, "photoAngles": tg, "modelAngles": r["model"], "angleErrDeg": round(r["err"], 2),
                   "iouBlocks": f["iouBlocks"], "iouSkin": f["iouSkin"], "indexTip": [round(x, 1) for x in r["indexTip"]], "box": box,
                   "fitted": "2026-11-28: finger directions measured on the user's photo (raised right palm); outlines checked on both hands"}
            (HERE / "open.json").write_text(json.dumps(res, indent=1), encoding="utf-8"); print(json.dumps({k: res[k] for k in ("iouSkin", "indexTip")}))
        elif cmd == "fit":
            start = dict(START, palms=1.45, palmt=-5, palmu=102, palmv=190, backs=1.45, backt=3, backu=287, backv=190)
            r = pg.evaluate(FIT, {"photo": data_url(photo), "js": js, "box": box, "start": start})
            q = {k: round(v, 2) for k, v in r["q"].items()}
            res = {"params": q, "iouBlocks": r["iouBlocks"], "iouSkin": r["iouSkin"], "box": box, "fitted": "2026-11-28, to the user's photo of a raised right palm and left back"}
            (HERE / "open.json").write_text(json.dumps(res, indent=1), encoding="utf-8"); print(json.dumps(res, indent=1))
        else:
            res = json.loads((HERE / "open.json").read_text(encoding="utf-8"))
            old = dict(OLD_PUSH, **{k: v for k, v in res["params"].items() if k[-1] in "stuv" and k[:4] in ("palm", "back")})
            r = pg.evaluate(SHOW, {"photo": data_url(photo), "js": js, "box": res["box"], "q": res["params"], "old": old})
            for k, v in r["shots"].items():
                if v: save_png(v, out / f"{k}.png")
            for k, v in r["overlay"].items(): save_png(v, out / f"overlay_{k}.png")
            print("wrote", sorted(p.name for p in out.iterdir()))
        b.close()
