window.loadScenes = async function () {
 const THREE = await import('three');
 const { RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js');
// Procedural 3D food — no image assets needed.


const P = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .45, ...o });
const glass = (color = '#ffffff', opacity = .2) => P(color, { transparent: true, opacity, roughness: .05, clearcoat: 1, clearcoatRoughness: .05, side: THREE.DoubleSide, depthWrite: false });
let seed = 7;
const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
const M = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); return m; };

// recentre + scale to a common size
function fit(g, size = 3) {
  const box = new THREE.Box3().setFromObject(g);
  const c = box.getCenter(new THREE.Vector3());
  const s = box.getSize(new THREE.Vector3());
  g.position.sub(c);
  const w = new THREE.Group(); w.add(g);
  w.scale.setScalar(size / Math.max(s.x, s.y, s.z));
  return w;
}

function donut() {
  const g = new THREE.Group(), t = new THREE.Group();
  t.add(M(new THREE.TorusGeometry(1, .48, 32, 80), P('#dba05c', { roughness: .8 })));
  const icing = M(new THREE.TorusGeometry(1, .5, 32, 80), P('#ff8fba', { roughness: .22, clearcoat: 1, clearcoatRoughness: .1 }), 0, 0, .2);
  icing.scale.z = .55; t.add(icing);
  const cols = ['#ffffff', '#ffe36e', '#7fd6ff', '#b69cff', '#ff5d5d', '#8de08d'];
  const cap = new THREE.CapsuleGeometry(.028, .12, 4, 8);
  for (let i = 0; i < 90; i++) {
    const u = rnd(0, Math.PI * 2), v = rnd(.5, Math.PI - .5), r = 1 + .5 * Math.cos(v);
    const s = M(cap, P(cols[i % cols.length], { roughness: .4 }), r * Math.cos(u), r * Math.sin(u), .2 + .275 * Math.sin(v) + .02);
    s.rotation.set(rnd(0, 3), rnd(0, 3), rnd(0, 3)); t.add(s);
  }
  t.rotation.x = -Math.PI / 2 + .6; g.add(t);
  return fit(g, 3.1);
}

function burger() {
  const g = new THREE.Group();
  const bun = P('#e2a04a', { roughness: .55, clearcoat: .4 });
  const bottom = M(new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), bun, 0, 0, 0); bottom.scale.y = .42; g.add(bottom);
  g.add(M(new THREE.CylinderGeometry(1.04, 1.04, .3, 48), P('#5b3320', { roughness: .85 }), 0, .2, 0));
  const ch = P('#ffc928', { roughness: .3, clearcoat: .6 });
  const c1 = M(new THREE.BoxGeometry(2.15, .05, 2.15), ch, 0, .4, 0); c1.rotation.y = Math.PI / 4; g.add(c1);
  const lg = new THREE.TorusGeometry(.98, .11, 14, 64); const pos = lg.attributes.position;
  for (let i = 0; i < pos.count; i++) { const a = Math.atan2(pos.getY(i), pos.getX(i)); pos.setZ(i, pos.getZ(i) + Math.sin(a * 7) * .07); }
  const lt = M(lg, P('#6fcf4a', { roughness: .5 }), 0, .5, 0); lt.rotation.x = Math.PI / 2; g.add(lt);
  g.add(M(new THREE.CylinderGeometry(.9, .9, .12, 40), P('#e8402e', { roughness: .25, clearcoat: 1 }), 0, .62, 0));
  const top = M(new THREE.SphereGeometry(1.04, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), bun, 0, .68, 0); top.scale.y = .85; g.add(top);
  const seedG = new THREE.SphereGeometry(.05, 8, 6), sm = P('#fff1cf');
  for (let i = 0; i < 34; i++) { const th = rnd(.05, 1.0), ph = rnd(0, Math.PI * 2);
    const s = M(seedG, sm, 1.03 * Math.sin(th) * Math.cos(ph), .68 + .88 * Math.cos(th), 1.03 * Math.sin(th) * Math.sin(ph)); s.scale.set(1, .6, 1.5); s.lookAt(0, 3, 0); g.add(s); }
  return fit(g, 3);
}

function latteTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  const gr = x.createRadialGradient(256, 256, 10, 256, 256, 256); gr.addColorStop(0, '#c58a52'); gr.addColorStop(1, '#6d4020');
  x.fillStyle = gr; x.fillRect(0, 0, 512, 512);
  const heart = (s, col) => { x.save(); x.translate(256, 290); x.scale(s, s); x.translate(-256, -290); x.fillStyle = col; x.beginPath();
    x.moveTo(256, 430); x.bezierCurveTo(80, 300, 110, 120, 256, 200); x.bezierCurveTo(402, 120, 432, 300, 256, 430); x.fill(); x.restore(); };
  heart(1, '#f8ebd9'); heart(.78, '#c58a52'); heart(.58, '#f8ebd9'); heart(.38, '#c58a52'); heart(.2, '#f8ebd9');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function latte() {
  const g = new THREE.Group();
  const pts = [[0, 0], [.55, 0], [.65, .05], [1, .7], [1.06, .98], [1.0, .98], [.94, .9], [.6, .15], [0, .15]].map(p => new THREE.Vector2(...p));
  g.add(M(new THREE.LatheGeometry(pts, 64), P('#fff7ee', { roughness: .15, clearcoat: 1, side: THREE.DoubleSide })));
  const surf = M(new THREE.CircleGeometry(.9, 64), new THREE.MeshPhysicalMaterial({ map: latteTexture(), roughness: .25, clearcoat: .8 }), 0, .8, 0); surf.rotation.x = -Math.PI / 2; g.add(surf);
  const h = M(new THREE.TorusGeometry(.3, .075, 14, 28, Math.PI * 1.2), P('#fff7ee', { roughness: .15, clearcoat: 1 }), 1.12, .55, 0); h.rotation.z = -Math.PI * .6; g.add(h);
  g.add(M(new THREE.CylinderGeometry(1.65, 1.2, .1, 64), P('#fff7ee', { roughness: .2, clearcoat: 1 }), 0, -.05, 0));
  g.add(M(new THREE.CylinderGeometry(.22, .22, .05, 16), P('#ffc6da'), 1.2, .01, .9)); // tiny cookie
  g.rotation.x = .35;
  return fit(g, 3.2);
}

function matcha() {
  const g = new THREE.Group();
  g.add(M(new THREE.CylinderGeometry(.74, .6, 1.3, 40), P('#f2ead6', { roughness: .3 }), 0, -.35, 0));       // milk
  g.add(M(new THREE.CylinderGeometry(.8, .74, .85, 40), P('#8fbf55', { roughness: .3, clearcoat: .5 }), 0, .72, 0)); // matcha
  const ice = glass('#ffffff', .55);
  for (let i = 0; i < 5; i++) { const c = M(new THREE.BoxGeometry(.42, .42, .42), ice, rnd(-.4, .4), 1.05 + rnd(0, .1), rnd(-.4, .4)); c.rotation.set(rnd(0, 3), rnd(0, 3), rnd(0, 3)); g.add(c); }
  const straw = M(new THREE.CylinderGeometry(.06, .06, 3, 12), P('#ff7aa8', { roughness: .3 }), .25, 1, 0); straw.rotation.z = -.18; g.add(straw);
  const cup = M(new THREE.CylinderGeometry(.84, .66, 2.4, 48, 1, true), glass('#dff5ff', .18), 0, .15, 0); cup.renderOrder = 2; g.add(cup);
  g.add(M(new THREE.CylinderGeometry(.66, .66, .06, 40), glass('#dff5ff', .5), 0, -1.05, 0));
  return fit(g, 3.2);
}

function pancakes() {
  const g = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const p = M(new THREE.CylinderGeometry(1.1 - i * .01, 1.12, .24, 56), P(i % 2 ? '#e7ae62' : '#f0bf78', { roughness: .65 }), 0, i * .25, 0); p.rotation.y = i; g.add(p);
    const ring = M(new THREE.TorusGeometry(1.1, .035, 8, 56), P('#c98a44', { roughness: .8 }), 0, i * .25 + .12, 0); ring.rotation.x = Math.PI / 2; g.add(ring);
  }
  const syrup = P('#a8431a', { roughness: .1, clearcoat: 1, transmission: 0, opacity: .96, transparent: true });
  g.add(M(new THREE.CylinderGeometry(.92, .92, .08, 48), syrup, 0, 1.28, 0));
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + rnd(-.2, .2), L = rnd(.2, .6);
    const d = M(new THREE.CapsuleGeometry(.09, L, 4, 10), syrup, Math.cos(a) * 1.0, 1.1 - L / 2 + .1 - (i % 3) * .2, Math.sin(a) * 1.0); g.add(d); }
  const bt = M(new THREE.BoxGeometry(.5, .22, .5), P('#ffe58a', { roughness: .3, clearcoat: .6 }), 0, 1.45, 0); bt.rotation.y = .4; g.add(bt);
  for (const [x, z] of [[.55, .2], [-.4, .5]]) { const s = M(new THREE.SphereGeometry(.2, 20, 16), P('#e4202f', { roughness: .25, clearcoat: 1 }), x, 1.42, z); s.scale.set(1, 1.2, 1); g.add(s);
    g.add(M(new THREE.ConeGeometry(.12, .1, 6), P('#3fa34d'), x, 1.65, z)); }
  for (const [x, z] of [[-.5, -.4], [.2, -.6], [.5, -.3]]) g.add(M(new THREE.SphereGeometry(.1, 14, 12), P('#3b3f8f', { roughness: .3, clearcoat: 1 }), x, 1.36, z));
  return fit(g, 3);
}

function boba() {
  const g = new THREE.Group();
  g.add(M(new THREE.CylinderGeometry(.8, .64, 1.9, 40), P('#d7a97c', { roughness: .35, clearcoat: .4 }), 0, -.1, 0));
  g.add(M(new THREE.CylinderGeometry(.8, .8, .22, 40), P('#fff3e0', { roughness: .4 }), 0, .9, 0));
  const pm = P('#2a1810', { roughness: .15, clearcoat: 1 }), pg = new THREE.SphereGeometry(.095, 14, 12);
  for (let i = 0; i < 90; i++) { const a = rnd(0, 6.28), r = Math.sqrt(rnd(0, 1)) * .5; g.add(M(pg, pm, Math.cos(a) * r, -.98 + Math.floor(i / 30) * .16 + rnd(0, .05), Math.sin(a) * r)); }
  const cup = M(new THREE.CylinderGeometry(.84, .66, 2.2, 48, 1, true), glass('#ffffff', .16), 0, 0, 0); cup.renderOrder = 2; g.add(cup);
  g.add(M(new THREE.CylinderGeometry(.88, .88, .1, 48), P('#d6c6f8', { roughness: .3, clearcoat: 1 }), 0, 1.12, 0));
  const straw = M(new THREE.CylinderGeometry(.11, .11, 2.9, 20), P('#b69cff', { roughness: .25, clearcoat: 1 }), .2, .9, 0); straw.rotation.z = -.15; g.add(straw);
  return fit(g, 3.3);
}

const BUILD = { donut, burger, latte, matcha, pancakes, boba };
const build = k => BUILD[k]();


const gsap = window.gsap;
const mkRenderer = canvas => {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; r.outputColorSpace = THREE.SRGBColorSpace;
  return r;
};
const setup = (r, scene) => {
  scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture;
  const key = new THREE.DirectionalLight('#fff0dc', 2.4); key.position.set(3, 5, 5); scene.add(key);
  const rim = new THREE.DirectionalLight('#ffb0d0', 2); rim.position.set(-5, 2, -3); scene.add(rim);
  scene.add(new THREE.AmbientLight('#ffffff', .5));
};
// render loop that only runs while the element is on screen and the tab is visible (battery friendly)
function runner(el, step) {
  let vis = false, on = false, raf = 0, last = 0;
  const tick = t => { raf = requestAnimationFrame(tick); const dt = Math.min((t - last) / 1000, .05); last = t; step(dt, t / 1000); };
  const sync = () => { const go = vis && !document.hidden; if (go && !on) { on = true; last = performance.now(); raf = requestAnimationFrame(tick); } else if (!go && on) { on = false; cancelAnimationFrame(raf); } };
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; sync(); }).observe(el);
  document.addEventListener('visibilitychange', sync);
}
const sizer = (r, cam, host, onResize) => {
  const f = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); onResize && onResize(w, h); };
  new ResizeObserver(f).observe(host); f();
};

/* ------------------------------ HERO ------------------------------ */
function createHero(canvas, onChange) {
  const host = canvas.parentElement, r = mkRenderer(canvas), scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(32, 1, .1, 60); cam.position.z = 14;
  setup(r, scene);
  const defs = [
    { k: 'donut', tint: '#FFC6DA', tilt: .55 },
    { k: 'matcha', tint: '#D2E6AE', tilt: .1 },
    { k: 'latte', tint: '#EBD3B8', tilt: .7 },
    { k: 'boba', tint: '#DCCEFA', tilt: .1 },
  ].map(o => { const g = new THREE.Group(), spin = new THREE.Group(); spin.add(build(o.k)); g.add(spin); g.scale.setScalar(0); g.visible = false; scene.add(g); return { ...o, g, spin, s: 0 }; });
  let W = 1, H = 1, halfH = Math.tan(THREE.MathUtils.degToRad(16)) * 14, narrow = false;
  sizer(r, cam, host, (w, h) => { W = w; H = h; narrow = w / h < .9; });
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth * 2 - 1; mouse.ty = e.clientY / innerHeight * 2 - 1; });
  let scroll = 0, idx = -1, acc = 0, started = false, boost = 0;
  const show = i => {
    if (i === idx) return;
    const old = defs[idx], nu = defs[i]; idx = i; acc = 0; boost = 1;
    if (old) { gsap.to(old, { s: 0, duration: .55, ease: 'back.in(1.4)', onComplete: () => { old.g.visible = false; } }); }
    nu.g.visible = true; gsap.killTweensOf(nu);
    gsap.fromTo(nu, { s: 0 }, { s: 1, duration: 1.5, delay: old ? .3 : 0, ease: 'elastic.out(1,.55)' });
    gsap.fromTo(nu.spin.rotation, { y: -Math.PI * 2.5 }, { y: 0, duration: 1.8, delay: old ? .3 : 0, ease: 'expo.out' });
    onChange && onChange(i, nu.tint);
  };
  addEventListener('keydown', () => {});
  host.parentElement.addEventListener('click', e => { if (started && !e.target.closest('a,button')) show((idx + 1) % defs.length); });
  runner(host, (dt, t) => {
    if (scrollY > innerHeight * 1.3) return; // covered: stop rendering (battery)
    mouse.x += (mouse.tx - mouse.x) * .06; mouse.y += (mouse.ty - mouse.y) * .06;
    scroll += (Math.min(scrollY / innerHeight, 1.2) - scroll) * Math.min(dt * 5, 1);
    if (started && (acc += dt) > 4.2) show((idx + 1) % defs.length);
    boost *= Math.pow(.02, dt);
    const pz = Math.min(scroll, 1), sc = narrow ? .95 : Math.min(1.0, 1.0 * (H / 780));
    for (const o of defs) {
      if (!o.g.visible) continue;
      o.g.position.set(mouse.x * .6, -halfH * (narrow ? .1 : .3) + Math.sin(t * .9) * .18 - mouse.y * .3 + pz * 1.5, pz * pz * 8);
      o.g.scale.setScalar(o.s * sc * (1 + pz * .3));
      o.spin.rotation.y += dt * (.35 + boost * 4 + pz * 4);
      o.spin.rotation.x = o.tilt + mouse.y * .3 + pz * 1.4;
      o.spin.rotation.z = Math.sin(t * .6) * .1 - mouse.x * .15;
    }
    r.render(scene, cam);
  });
  return { intro() { started = true; show(0); } };
}

/* ------------------------------ MENU ------------------------------ */
function createMenu(canvas, order) {
  const host = canvas.parentElement, r = mkRenderer(canvas), scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 60); cam.position.set(0, .2, 8.6);
  setup(r, scene); sizer(r, cam, canvas, null);
  const root = new THREE.Group(); scene.add(root);
  const items = order.map(k => { const pivot = new THREE.Group(), spin = new THREE.Group(); spin.add(build(k)); pivot.add(spin); pivot.visible = false; pivot.scale.setScalar(0); root.add(pivot); return { pivot, spin }; });

  // sparkle burst
  const N = 70, pos = new Float32Array(N * 3), vel = [];
  for (let i = 0; i < N; i++) vel.push(new THREE.Vector3());
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const sc = document.createElement('canvas'); sc.width = sc.height = 64; const sx = sc.getContext('2d'); const sg = sx.createRadialGradient(32, 32, 0, 32, 32, 32); sg.addColorStop(0, '#fff'); sg.addColorStop(.4, '#fff'); sg.addColorStop(1, 'rgba(255,255,255,0)'); sx.fillStyle = sg; sx.fillRect(0, 0, 64, 64);
  const pm = new THREE.PointsMaterial({ map: new THREE.CanvasTexture(sc), size: .2, color: '#ffffff', transparent: true, opacity: 0, depthWrite: false, sizeAttenuation: true });
  const pts = new THREE.Points(pg, pm); scene.add(pts); let life = 0;
  const burst = (color = '#fff') => { pm.color.set(color); for (let i = 0; i < N; i++) { pos.fill(0, i * 3, i * 3 + 3); vel[i].randomDirection().multiplyScalar(2 + Math.random() * 4); } life = 1; };

  let rotT = 0, cur = -1, drag = false, lastX = 0, vel0 = 0, spinVel = .5;
  host.addEventListener('pointerdown', e => { if (e.target.closest('.arrow')) return; drag = true; lastX = e.clientX; host.setPointerCapture(e.pointerId); });
  host.addEventListener('pointermove', e => {
    const b = host.getBoundingClientRect(); mouse.tx = (e.clientX - b.left) / b.width * 2 - 1; mouse.ty = (e.clientY - b.top) / b.height * 2 - 1;
    if (drag) { vel0 = (e.clientX - lastX) * .012; lastX = e.clientX; }
  });
  const up = () => { drag = false; };
  host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
  host.addEventListener('pointerleave', () => { mouse.tx = mouse.ty = 0; });
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

  runner(host, (dt, t) => {
    mouse.x += (mouse.tx - mouse.x) * .08; mouse.y += (mouse.ty - mouse.y) * .08;
    root.rotation.y += (rotT - root.rotation.y) * Math.min(dt * 6, 1); root.rotation.x = mouse.y * .22; root.rotation.z = -mouse.x * .06; root.position.y = Math.sin(t * 1.1) * .12;
    const it = items[cur];
    if (it) {
      if (drag) { it.spin.rotation.y += vel0; spinVel = vel0 / Math.max(dt, .001); vel0 *= .5; }
      else { spinVel += (.5 - spinVel) * Math.min(dt * 1.2, 1); it.spin.rotation.y += spinVel * dt; }
    }
    if (life > 0) { life -= dt * .9; pm.opacity = Math.max(life, 0); for (let i = 0; i < N; i++) { pos[i * 3] += vel[i].x * dt; pos[i * 3 + 1] += vel[i].y * dt; pos[i * 3 + 2] += vel[i].z * dt; } pg.attributes.position.needsUpdate = true; }
    r.render(scene, cam);
  });

  return {
    select(i, color) {
      if (i === cur) return;
      const out = items[cur], inn = items[i]; cur = i;
      if (out) { gsap.to(out.pivot.scale, { x: 0, y: 0, z: 0, duration: .45, ease: 'back.in(2)', onComplete: () => { if (items[cur] !== out) out.pivot.visible = false; } }); gsap.to(out.pivot.rotation, { y: '+=3.5', duration: .45, ease: 'power2.in' }); }
      gsap.killTweensOf([inn.pivot.scale, inn.pivot.position, inn.pivot.rotation]);
      inn.pivot.visible = true; inn.pivot.scale.setScalar(0); inn.pivot.rotation.y = -3.5; inn.pivot.position.y = -2;
      gsap.to(inn.pivot.scale, { x: 1, y: 1, z: 1, duration: 1.2, delay: out ? .3 : 0, ease: 'elastic.out(1,.55)' });
      gsap.to(inn.pivot.rotation, { y: 0, duration: 1, delay: out ? .3 : 0, ease: 'expo.out' });
      gsap.to(inn.pivot.position, { y: 0, duration: 1, delay: out ? .3 : 0, ease: 'back.out(1.8)' });
      gsap.delayedCall(out ? .45 : .1, () => burst(color));
    },
    scrollRot(p) { rotT = p * Math.PI * 2; },
    pop(color) { const it = items[cur]; if (!it) return; gsap.fromTo(it.pivot.scale, { x: 1.25, y: .8, z: 1.25 }, { x: 1, y: 1, z: 1, duration: .9, ease: 'elastic.out(1,.4)' }); burst(color); },
  };
}


/* ------------------------------ THUMBS (one shared renderer for every menu item) ------------------------------ */
function createThumbs() {
  const SH = window.makeShapes(THREE, { P, glass, M, fit, rnd });
  Object.assign(SH, { 'Strawberry Cloud Donut': donut, 'Golden Hour Smash Burger': burger, 'Heart-Art Oat Latte': latte, 'Cloud Iced Matcha': matcha, 'Soufflé Pancake Stack': pancakes, 'Brown-Sugar Boba': boba });
  const cv = document.createElement('canvas'), r = mkRenderer(cv); r.setPixelRatio(1); r.setSize(256, 256, false); r.setClearColor(0x000000, 0);
  const scene = new THREE.Scene(); setup(r, scene);
  const cam = new THREE.PerspectiveCamera(26, 1, .1, 50); cam.position.set(0, 3.2, 9.3); cam.lookAt(0, 0, 0);
  const pivot = new THREE.Group(); pivot.rotation.x = .3; scene.add(pivot);
  const cache = new Map();
  const get = name => { if (!cache.has(name)) { const f = SH[name]; let m = null; try { m = f ? f() : null; } catch (e) { console.warn('shape failed', name, e); } cache.set(name, m); } return cache.get(name); };
  const draw = (name, target, rot = .6) => {
    const m = get(name); if (!m) return false;
    pivot.add(m); m.rotation.y = rot; r.render(scene, cam); pivot.remove(m);
    const x = target.getContext('2d'); x.clearRect(0, 0, target.width, target.height); x.drawImage(cv, 0, 0, target.width, target.height); return true;
  };
  return { draw, has: n => !!SH[n] };
}

 return { createHero, createMenu, createThumbs };
};
