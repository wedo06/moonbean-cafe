// Procedural 3D shapes for every item on the full menu (no images, just geometry + materials).
window.makeShapes = function (THREE, H) {
  const { P, glass, M, fit, rnd } = H;
  const V2 = a => a.map(p => new THREE.Vector2(p[0], p[1]));
  const G = () => new THREE.Group();
  const cyl = (rt, rb, h, mat, x = 0, y = 0, z = 0, seg = 40) => M(new THREE.CylinderGeometry(rt, rb, h, seg), mat, x, y, z);
  const sph = (r, mat, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => { const m = M(new THREE.SphereGeometry(r, 24, 16), mat, x, y, z); m.scale.set(sx, sy, sz); return m; };
  const box = (w, h, d, mat, x = 0, y = 0, z = 0) => M(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
  const tor = (r, t, mat, x = 0, y = 0, z = 0, arc = Math.PI * 2) => { const m = M(new THREE.TorusGeometry(r, t, 12, 40, arc), mat, x, y, z); m.rotation.x = Math.PI / 2; return m; };
  const white = '#fff7ee';
  const cer = c => P(c || white, { roughness: .18, clearcoat: 1, side: THREE.DoubleSide });
  const matt = (c, r = .7) => P(c, { roughness: r });
  const gloss = c => P(c, { roughness: .15, clearcoat: 1 });
  const plate = (r = 1.8, c) => cyl(r, r * .72, .1, cer(c), 0, -.05, 0, 56);
  const spin = (g, y) => { g.rotation.y = y; return g; };

  function bowl(r, h, col) {
    return M(new THREE.LatheGeometry(V2([[0, 0], [r * .42, 0], [r * .52, .06], [r + .06, h], [r, h], [r * .5, .16], [0, .16]]), 56), cer(col));
  }

  /* ---------- hot drinks ---------- */
  function mug(o = {}) {
    const g = G(), w = o.w || 1, h = o.h || 1;
    g.add(M(new THREE.LatheGeometry(V2([[0, 0], [.5, 0], [.62, .05], [.92 * w, .75 * h], [.97 * w, h], [.9 * w, h], [.85 * w, .92 * h], [.56, .14], [0, .14]]), 48), cer(o.cup)));
    const ly = .8 * h;
    g.add(cyl(.86 * w, .86 * w, .04, gloss(o.liquid || '#6b3f22'), 0, ly, 0));
    if (o.foam) g.add(sph(.86 * w, matt('#fbf1e2'), 0, ly, 0, 1, o.foam, 1));
    if (o.cocoa) for (let i = 0; i < 46; i++) { const a = rnd(0, 6.28), r = Math.sqrt(rnd(0, 1)) * .75 * w; g.add(sph(.03, matt('#4a2a15'), Math.cos(a) * r, ly + o.foam * .86 * w * Math.sqrt(Math.max(0, 1 - (r / (.86 * w)) ** 2)), Math.sin(a) * r)); }
    if (o.cream) { for (let i = 0; i < 4; i++) g.add(sph(.55 - i * .1, matt('#ffffff', .5), 0, ly + .12 + i * .17, 0, 1, .6, 1)); g.add(sph(.08, gloss('#3b1d10'), 0, ly + .78, 0)); g.add(tor(.5, .03, gloss('#3b1d10'), 0, ly + .2, 0)); }
    const hd = M(new THREE.TorusGeometry(.3 * h, .075, 14, 28, Math.PI * 1.2), cer(o.cup), .98 * w, .5 * h, 0); hd.rotation.z = -Math.PI * .6; g.add(hd);
    const s = cyl(1.55, 1.15, .1, cer(o.cup), 0, -.05, 0, 56); g.add(s);
    if (o.spoon) { g.add(box(.9, .04, .14, P('#cfd3d8', { metalness: 1, roughness: .2 }), 1.0, .02, .9)); }
    g.rotation.x = .2; return fit(g, 3.1);
  }
  const espresso = () => mug({ w: .72, h: .72, liquid: '#c5823a', spoon: 1 });
  const americano = () => mug({ w: 1.1, h: 1.1, liquid: '#2c170c' });
  const flatWhite = () => mug({ liquid: '#b98650', foam: .1 });
  const cappuccino = () => mug({ liquid: '#b98650', foam: .55, cocoa: 1 });
  const mocha = () => mug({ liquid: '#4a2616', cream: 1 });

  function carafe() {
    const g = G();
    g.add(M(new THREE.LatheGeometry(V2([[0, 0], [.9, 0], [.95, .1], [.95, 1.2], [.55, 1.8], [.5, 2.2]]), 40), glass('#ffffff', .22)));
    g.add(cyl(.88, .88, 1.0, gloss('#3a1e0f'), 0, .58, 0));
    const d = cyl(1.15, .45, 1.0, cer('#ffffff'), 0, 2.45, 0, 40); d.material = cer('#ffffff'); g.add(d);
    g.add(tor(1.15, .06, cer('#ffffff'), 0, 2.95, 0)); g.add(cyl(.95, .5, .05, matt('#2a170c'), 0, 2.7, 0));
    const hd = M(new THREE.TorusGeometry(.35, .06, 12, 24, Math.PI), cer('#ffffff'), 1.0, 2.6, 0); hd.rotation.z = -Math.PI / 2; g.add(hd);
    g.rotation.x = .1; return fit(g, 3.3);
  }
  function affogato() {
    const g = G();
    g.add(M(new THREE.LatheGeometry(V2([[0, 0], [.3, 0], [.22, .5], [1.1, 1.0], [1.15, 1.5], [1.08, 1.5], [1.02, 1.05], [.15, .6]]), 40), glass('#ffffff', .3)));
    g.add(cyl(1.02, 1.02, .08, gloss('#2a1308'), 0, 1.1, 0));
    g.add(sph(.72, matt('#fff2d2', .5), 0, 1.55, 0, 1, .95, 1));
    for (let i = 0; i < 5; i++) { const a = i * 1.25; g.add(sph(.12, gloss('#3a1d0e'), Math.cos(a) * .62, 1.5 - (i % 2) * .12, Math.sin(a) * .62, 1, 1.6, 1)); }
    const w = box(1.5, .05, .3, matt('#e0b878'), .5, 2.0, .2); w.rotation.z = -.6; g.add(w);
    g.add(cyl(.8, .8, .06, glass('#ffffff', .3), 0, -.03, 0));
    return fit(g, 3.2);
  }

  /* ---------- cold drinks ---------- */
  function drink(o) {
    const g = G(), HH = 2.4, rt = .82, rb = .66, fill = HH * .78, L = o.layers, total = L.reduce((a, l) => a + l[1], 0);
    let y = -HH / 2 + .08;
    const rAt = yy => rb + (rt - rb) * ((yy + HH / 2) / HH);
    L.forEach(([c, f]) => { const hh = fill * f / total; g.add(cyl(rAt(y + hh) - .01, rAt(y) - .01, hh, P(c, { roughness: .3, clearcoat: .4, transparent: !!o.soft, opacity: o.soft ? .9 : 1 }), 0, y + hh / 2, 0)); y += hh; });
    const top = y;
    if (o.top) g.add(sph(rAt(top) - .02, matt(o.top, .6), 0, top, 0, 1, .38, 1));
    const ice = glass('#ffffff', .6);
    for (let i = 0; i < (o.ice || 0); i++) { const c = box(.4, .4, .4, ice, rnd(-.38, .38), top + rnd(-.05, .12), rnd(-.38, .38)); c.rotation.set(rnd(0, 3), rnd(0, 3), rnd(0, 3)); g.add(c); }
    if (o.bubbles) for (let i = 0; i < 26; i++) g.add(sph(.035, glass('#ffffff', .8), rnd(-.5, .5), rnd(-HH / 2 + .3, top), rnd(-.5, .5)));
    const sh = M(new THREE.CylinderGeometry(rt, rb, HH, 48, 1, true), glass('#dff5ff', .17), 0, 0, 0); sh.renderOrder = 2; g.add(sh);
    g.add(cyl(rb, rb, .08, glass('#dff5ff', .5), 0, -HH / 2, 0));
    if (o.straw !== false) { const st = cyl(.06, .06, 3, P(o.straw || '#ff7aa8', { roughness: .3 }), .25, .9, 0, 12); st.rotation.z = -.16; g.add(st); }
    if (o.garnish === 'lemon') { const w = G(); w.add(tor(.36, .06, matt('#ffe14d'))); w.add(cyl(.34, .34, .05, matt('#fff0a0'), 0, 0, 0, 24)); w.rotation.set(0, 0, Math.PI / 2 - .3); w.position.set(.75, HH / 2 - .05, 0); g.add(w); }
    if (o.garnish === 'peach') { const w = sph(.38, matt('#ffa95c', .45), .72, HH / 2 - .04, .1, 1, .8, .5); w.rotation.z = .5; g.add(w); g.add(sph(.2, matt('#ffd9a8'), .74, HH / 2 - .02, .22, 1, .7, .3)); }
    if (o.garnish === 'berry') { const b = sph(.26, gloss('#e4202f'), .7, HH / 2 - .02, .2, 1, 1.2, 1); g.add(b); g.add(M(new THREE.ConeGeometry(.15, .12, 6), matt('#3fa34d'), .7, HH / 2 + .28, .2)); }
    return fit(g, 3.3);
  }
  const icedLatte = () => drink({ layers: [['#f4ead8', .45], ['#a97444', .3], ['#5a3320', .25]], ice: 5, straw: '#d6c6f8' });
  const coldBrew = () => drink({ layers: [['#251209', 1]], ice: 6, straw: '#222' });
  const taro = () => drink({ layers: [['#b99be8', .4], ['#6a4a2b', .3], ['#f6eefc', .3]], ice: 4, top: '#fffaf2', straw: '#b69cff' });
  const strawberryMilk = () => drink({ layers: [['#ffb6cf', .7], ['#ff8fb1', .3]], ice: 3, garnish: 'berry', straw: '#e4202f' });
  const lemonSoda = () => drink({ layers: [['#fff2a0', .5], ['#ffe14d', .5]], ice: 5, bubbles: 1, garnish: 'lemon', straw: '#6fcf4a' });
  const peachTea = () => drink({ layers: [['#ffc78a', .55], ['#e98f45', .45]], ice: 5, garnish: 'peach', straw: '#ff7aa8' });
  const spanish = () => drink({ layers: [['#fff1d0', .3], ['#c79a68', .3], ['#4a2a18', .4]], top: '#fbf1e2', straw: false });

  /* ---------- bakes ---------- */
  function croissant(o = {}) {
    const g = G(), mat = matt(o.col || '#d99a4a', .55), n = 15;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1) - .5, a = t * Math.PI * 1.1, s = 1 - Math.abs(t) * 1.5, R = 1.5;
      const seg = sph(.5, mat, Math.sin(a) * R, .1 + .38 * s, -(1 - Math.cos(a)) * R, 1.05, .5 + .75 * s, .55 + .8 * s); seg.rotation.y = a; seg.rotation.z = (i % 2 ? .06 : -.06); g.add(seg);
    }
    if (o.almond) { for (let i = 0; i < 18; i++) { const a = rnd(-.5, .5) * 1.1 * Math.PI * .85; const al = sph(.1, matt('#f2deb0', .5), Math.sin(a) * 1.5, .75 + rnd(0, .1), -(1 - Math.cos(a)) * 1.5 + rnd(-.1, .1), 1.6, .4, 1); al.rotation.set(rnd(0, 3), rnd(0, 3), rnd(0, 3)); g.add(al); } for (let i = 0; i < 40; i++) { const a = rnd(-.5, .5) * 1.1 * Math.PI; g.add(sph(.025, matt('#ffffff', .9), Math.sin(a) * 1.5 + rnd(-.25, .25), .8 + rnd(-.1, .1), -(1 - Math.cos(a)) * 1.5 + rnd(-.25, .25))); } }
    g.add(plate(2.5)); return fit(g, 3.4);
  }
  const butterCroissant = () => croissant({ col: '#e0a24c' });
  const almondCroissant = () => croissant({ col: '#c98a42', almond: 1 });

  function cinnamonRoll() {
    const g = G();
    g.add(cyl(1.15, 1.2, .62, matt('#e7b66e', .6), 0, .31, 0, 48));
    const pts = []; for (let i = 0; i <= 90; i++) { const t = i / 90, a = t * Math.PI * 7; pts.push(new THREE.Vector3(Math.cos(a) * (.12 + t * .98), .64, Math.sin(a) * (.12 + t * .98))); }
    g.add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, .09, 8), matt('#8a4a22', .6)));
    const p2 = pts.map((p, i) => { const t = i / 90, a = t * Math.PI * 7 + .5; return new THREE.Vector3(Math.cos(a) * (.18 + t * .9), .7, Math.sin(a) * (.18 + t * .9)); });
    g.add(M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p2), 160, .1, 8), gloss('#ffffff')));
    g.add(plate(1.9)); return fit(g, 3.1);
  }
  function muffin() {
    const g = G();
    g.add(cyl(1.0, .72, .9, matt('#ead6b6', .8), 0, .45, 0, 32));
    for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; const r = cyl(.03, .03, .85, matt('#cdb48c'), Math.cos(a) * .86, .45, Math.sin(a) * .86, 6); g.add(r); }
    g.add(sph(1.12, matt('#d6a050', .6), 0, .95, 0, 1, .72, 1));
    for (let i = 0; i < 12; i++) { const th = rnd(.1, 1.0), ph = rnd(0, 6.28); g.add(sph(.1, gloss('#3b3f8f'), 1.12 * Math.sin(th) * Math.cos(ph), .95 + .8 * Math.cos(th) * .72 * 1.1, 1.12 * Math.sin(th) * Math.sin(ph))); }
    g.add(plate(1.8)); return fit(g, 3.1);
  }
  function danish() {
    const g = G(), pm = matt('#dca458', .55), d = box(2.2, .34, 2.2, pm, 0, .17, 0); d.rotation.y = Math.PI / 4; g.add(d);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; const c = sph(.45, pm, Math.cos(a) * 1.05, .42, Math.sin(a) * 1.05, 1, .6, 1); g.add(c); }
    g.add(sph(.62, gloss('#98c264'), 0, .4, 0, 1, .55, 1));
    for (let i = 0; i < 22; i++) { const a = rnd(0, 6.28), r = rnd(0, .75); g.add(sph(.05, matt('#6ea043'), Math.cos(a) * r, .62, Math.sin(a) * r)); }
    for (let i = 0; i < 40; i++) g.add(sph(.022, matt('#ffffff'), rnd(-.9, .9), .5, rnd(-.9, .9)));
    g.add(plate(2.0)); return fit(g, 3.1);
  }
  function slice(w, h, d, col) {
    const s = new THREE.Shape(), x = w / 2; s.moveTo(-x, 0); s.lineTo(x, 0); s.lineTo(x, h * .7); s.bezierCurveTo(x * 1.3, h * 1.02, x * .5, h * 1.18, 0, h * 1.12); s.bezierCurveTo(-x * .5, h * 1.18, -x * 1.3, h * 1.02, -x, h * .7); s.closePath();
    return M(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 3, curveSegments: 16 }), matt(col, .7));
  }
  function bananaBread() {
    const g = G();
    for (let i = 0; i < 2; i++) { const s = slice(1.7, 1.5, .4, '#b97a3a'); s.position.set(i ? .35 : -.35, 0, i ? -.5 : .35); s.rotation.y = i ? -.25 : .15; g.add(s);
      const f = slice(1.45, 1.25, .02, '#e6bf7e'); f.position.set(s.position.x, .08, s.position.z + .46); f.rotation.y = s.rotation.y; g.add(f);
      for (let k = 0; k < 3; k++) { const c = cyl(.22, .22, .03, matt('#f5df8f'), s.position.x + (k - 1) * .42, .7 + (k % 2) * .25, s.position.z + .5, 20); c.rotation.x = Math.PI / 2; c.rotation.y = s.rotation.y; g.add(c); } }
    g.add(plate(2.2)); return fit(g, 3.1);
  }
  function cookie() {
    const g = G();
    g.add(sph(1.3, matt('#d29c56', .85), 0, .22, 0, 1, .2, 1));
    for (let i = 0; i < 16; i++) { const a = rnd(0, 6.28), r = Math.sqrt(rnd(0, 1)) * 1.0; const c = box(.28, .15, .24, gloss('#3a2013'), Math.cos(a) * r, .43, Math.sin(a) * r); c.rotation.y = rnd(0, 3); g.add(c); }
    for (let i = 0; i < 8; i++) { const a = rnd(0, 6.28), r = rnd(.2, 1.1); g.add(sph(.08, matt('#b8803f'), Math.cos(a) * r, .42, Math.sin(a) * r)); }
    g.add(plate(1.9)); return fit(g, 3);
  }

  /* ---------- brunch ---------- */
  function toastSlice(col) { const s = slice(2.2, 1.9, .26, col); s.rotation.x = -Math.PI / 2; s.position.z = .95; return s; }
  function avocadoToast() {
    const g = G(); g.add(toastSlice('#d9a45b'));
    g.add(sph(.95, matt('#9ccb5b', .5), 0, .5, -.1, 1.05, .32, .85));
    for (let i = 0; i < 14; i++) g.add(sph(.045, gloss('#d12a1d'), rnd(-.7, .7), .8, rnd(-.6, .4)));
    const eg = sph(.6, gloss('#fffdf6'), .15, .62, -.1, 1.2, .18, 1); g.add(eg); g.add(sph(.22, gloss('#ffb300'), .2, .78, -.1, 1, .8, 1));
    g.add(plate(2.1)); return fit(g, 3.2);
  }
  function benedict() {
    const g = G();
    for (const x of [-.95, .95]) {
      g.add(cyl(.82, .82, .3, matt('#e5c288', .7), x, .15, 0, 32));
      g.add(cyl(.76, .76, .12, matt('#e98aa0', .5), x, .36, 0, 32));
      g.add(sph(.66, gloss('#fffdf6'), x, .6, 0, 1, .55, 1));
      g.add(sph(.6, P('#ffd75e', { roughness: .25, clearcoat: .8, transparent: true, opacity: .93 }), x, .72, 0, 1, .42, 1));
      for (let i = 0; i < 6; i++) g.add(cyl(.02, .02, .2, matt('#3fa34d'), x + rnd(-.3, .3), .98, rnd(-.3, .3), 5));
    }
    g.add(plate(2.15)); return fit(g, 3.3);
  }
  function shakshuka() {
    const g = G();
    g.add(M(new THREE.LatheGeometry(V2([[0, 0], [1.4, 0], [1.55, .5], [1.45, .5], [1.32, .08], [0, .08]]), 48), P('#2a2a2e', { roughness: .5, metalness: .5, side: THREE.DoubleSide })));
    g.add(cyl(1.38, 1.38, .06, gloss('#c8341c'), 0, .38, 0, 48));
    for (const [x, z] of [[-.55, -.35], [.5, -.4], [0, .55]]) { g.add(sph(.42, gloss('#fffdf6'), x, .44, z, 1, .22, 1)); g.add(sph(.17, gloss('#ffb300'), x, .54, z, 1, .8, 1)); }
    for (let i = 0; i < 14; i++) g.add(box(.14, .1, .14, matt('#ffffff'), rnd(-1, 1), .44, rnd(-1, 1)));
    for (let i = 0; i < 18; i++) g.add(sph(.045, matt('#3fa34d'), rnd(-1, 1), .45, rnd(-1, 1)));
    g.add(box(1.5, .1, .24, P('#2a2a2e', { metalness: .5, roughness: .5 }), 2.25, .35, 0));
    return fit(g, 3.3);
  }
  function granola() {
    const g = G(); g.add(bowl(1.25, 1.1, '#bcd7e8'));
    g.add(sph(1.1, matt('#fffaf0', .6), 0, .88, 0, 1, .42, 1));
    for (let i = 0; i < 26; i++) { const a = rnd(0, 6.28), r = Math.sqrt(rnd(0, 1)) * .85; const c = box(.22, .12, .18, matt('#c78a3d', .8), Math.cos(a) * r, 1.18 - r * .25, Math.sin(a) * r); c.rotation.set(rnd(0, 3), rnd(0, 3), rnd(0, 3)); g.add(c); }
    for (let i = 0; i < 5; i++) { const a = i * 1.3; g.add(sph(.2, gloss('#e4202f'), Math.cos(a) * .5, 1.3, Math.sin(a) * .5, 1, 1.15, 1)); }
    for (let i = 0; i < 6; i++) g.add(sph(.09, gloss('#3b3f8f'), rnd(-.7, .7), 1.28, rnd(-.7, .7)));
    return fit(g, 3.1);
  }
  function frenchToast() {
    const g = G();
    for (let i = 0; i < 3; i++) { const s = box(1.7, .5, 1.7, matt('#e0a64e', .65), i * .12 - .1, .3 + i * .5, i * .05); s.rotation.y = i * .35 - .3; g.add(s); g.add(box(1.5, .02, 1.5, matt('#b8742a', .7), s.position.x, .56 + i * .5, s.position.z).rotateY(s.rotation.y)); }
    for (let i = 0; i < 70; i++) g.add(sph(.028, matt('#ffffff', .95), rnd(-.7, .7), 1.4, rnd(-.7, .7)));
    g.add(sph(.4, matt('#fff8e8', .5), 0, 1.65, 0, 1, .85, 1));
    for (const [x, z] of [[.9, .3], [-.8, .6]]) g.add(sph(.22, gloss('#e4202f'), x, .3, z + 1.2, 1, 1.2, 1));
    g.add(plate(2.5)); return fit(g, 3.2);
  }
  function burrito() {
    const g = G(), tm = matt('#e8c689', .8);
    const b = cyl(.6, .6, 2.6, tm, 0, .6, 0, 32); b.rotation.z = Math.PI / 2; g.add(b);
    for (let i = 0; i < 5; i++) g.add(box(.05, .02, 1.1, matt('#a4672b'), -.9 + i * .45, 1.2, 0));
    const e = cyl(.5, .5, .06, matt('#ffd75e'), 1.32, .6, 0, 24); e.rotation.z = Math.PI / 2; g.add(e);
    for (const [y, z, c] of [[.8, .15, '#c8341c'], [.4, -.2, '#3fa34d'], [.6, .25, '#e8c689']]) g.add(sph(.14, matt(c), 1.36, y, z));
    g.add(plate(2.3)); return fit(g, 3.3);
  }

  /* ---------- kitchen ---------- */
  function pestoMelt() {
    const g = G();
    g.add(box(2.2, .32, 2.2, matt('#d9a45b'), 0, .16, 0));
    g.add(box(2.0, .16, 2.0, matt('#6e9b35', .5), 0, .4, 0));
    g.add(box(2.15, .14, 2.15, matt('#fff8e8', .4), 0, .55, 0));
    for (const [x, z] of [[-.5, -.4], [.5, .3], [-.2, .6]]) g.add(cyl(.42, .42, .1, gloss('#e8402e'), x, .68, z, 24));
    g.add(box(2.2, .32, 2.2, matt('#c98a3d', .7), 0, .9, 0));
    for (let i = 0; i < 4; i++) g.add(box(2.1, .03, .08, matt('#7a4a1e'), 0, 1.07, -.7 + i * .45));
    g.add(sph(.1, matt('#fff8e8'), 1.08, .52, .3, 1, 3, 1));
    g.rotation.y = .5; return fit(g, 3.2);
  }
  function chickenSandwich() {
    const g = G(), bun = matt('#e2a04a', .55);
    const bt = sph(1.1, bun, 0, 0, 0, 1, .4, 1); bt.geometry = new THREE.SphereGeometry(1.1, 40, 20, 0, 6.283, Math.PI / 2, Math.PI / 2); g.add(bt);
    g.add(cyl(1.2, 1.2, .08, matt('#6fcf4a', .5), 0, .12, 0, 40));
    for (let i = 0; i < 3; i++) g.add(cyl(.28, .28, .05, matt('#8fc36a', .5), Math.cos(i * 2.1) * .6, .22, Math.sin(i * 2.1) * .6, 20));
    g.add(sph(1.12, matt('#d9892f', .8), 0, .45, 0, 1, .26, 1));
    for (let i = 0; i < 40; i++) { const a = rnd(0, 6.28), r = Math.sqrt(rnd(0, 1)) * 1.05; g.add(sph(.12, matt('#d4802a', .85), Math.cos(a) * r, .6, Math.sin(a) * r, 1, .6, 1)); }
    g.add(tor(.7, .06, matt('#e24b2a', .4), 0, .66, 0));
    const tp = M(new THREE.SphereGeometry(1.12, 40, 20, 0, 6.283, 0, Math.PI / 2), bun, 0, .78, 0); tp.scale.y = .85; g.add(tp);
    for (let i = 0; i < 24; i++) { const th = rnd(.05, 1.0), ph = rnd(0, 6.28); g.add(sph(.045, matt('#fff1cf'), 1.1 * Math.sin(th) * Math.cos(ph), .78 + .95 * Math.cos(th), 1.1 * Math.sin(th) * Math.sin(ph), 1, .6, 1.5)); }
    return fit(g, 3);
  }
  function mac() {
    const g = G(); g.add(bowl(1.3, 1.0, '#3d3a3a'));
    g.add(sph(1.15, matt('#f2b83c', .5), 0, .8, 0, 1, .55, 1));
    const eg = new THREE.TorusGeometry(.13, .06, 8, 14, Math.PI), mm = gloss('#f6c94f');
    for (let i = 0; i < 70; i++) { const a = rnd(0, 6.28), r = Math.sqrt(rnd(0, 1)) * 1.0; const e = M(eg, mm, Math.cos(a) * r, 1.0 + (1 - r) * .45 * rnd(.6, 1), Math.sin(a) * r); e.rotation.set(rnd(0, 3), rnd(0, 3), rnd(0, 3)); g.add(e); }
    for (let i = 0; i < 40; i++) { const a = rnd(0, 6.28), r = Math.sqrt(rnd(0, 1)) * .8; g.add(sph(.05, matt('#c98a42'), Math.cos(a) * r, 1.28 - r * .15, Math.sin(a) * r)); }
    for (let i = 0; i < 6; i++) { const a = rnd(0, 6.28), r = rnd(.1, .6); g.add(sph(.12, gloss('#1c1410'), Math.cos(a) * r, 1.36, Math.sin(a) * r, 1, .25, 1)); }
    return fit(g, 3.1);
  }
  function caesar() {
    const g = G(); g.add(bowl(1.5, 1.0, '#ffffff'));
    for (let i = 0; i < 26; i++) { const a = rnd(0, 6.28), r = Math.sqrt(rnd(0, 1)) * 1.2; const l = sph(.45, matt(i % 2 ? '#7bbf4a' : '#a8d66a', .5), Math.cos(a) * r, .6 + (1 - r / 1.3) * .5 + rnd(0, .2), Math.sin(a) * r, 1, .28, .7); l.rotation.set(rnd(-.4, .4), rnd(0, 6), rnd(-.4, .4)); g.add(l); }
    for (let i = 0; i < 9; i++) { const a = rnd(0, 6.28), r = rnd(.1, .9); const c = box(.3, .28, .3, matt('#d9a05b', .8), Math.cos(a) * r, 1.15, Math.sin(a) * r); c.rotation.set(rnd(0, 3), rnd(0, 3), rnd(0, 3)); g.add(c); }
    for (let i = 0; i < 9; i++) { const a = rnd(0, 6.28), r = rnd(.1, 1); const s = box(.4, .03, .12, matt('#fff3cf', .5), Math.cos(a) * r, 1.28, Math.sin(a) * r); s.rotation.y = rnd(0, 3); g.add(s); }
    return fit(g, 3.2);
  }
  function fries() {
    const g = G();
    const tray = box(1.9, 1.1, 1.0, matt('#e4402a', .6), 0, .55, 0); g.add(tray); g.add(box(1.95, .3, 1.05, matt('#ffffff', .6), 0, .95, 0));
    const fm = matt('#f0b94a', .55);
    for (let i = 0; i < 46; i++) { const h = rnd(1.2, 2.0); const f = box(.16, h, .16, fm, rnd(-.75, .75), 1.1 + h / 2 - .25, rnd(-.35, .35)); f.rotation.set(rnd(-.35, .35), rnd(0, 3), rnd(-.35, .35)); g.add(f); }
    for (let i = 0; i < 7; i++) g.add(sph(.3, gloss('#ffc928'), rnd(-.6, .6), 1.55 + rnd(0, .4), rnd(-.3, .3), 1, .3, 1));
    for (let i = 0; i < 6; i++) g.add(tor(.14, .035, matt('#4fa83d'), rnd(-.6, .6), 1.8 + rnd(0, .3), rnd(-.3, .3)));
    for (let i = 0; i < 14; i++) g.add(cyl(.03, .03, .16, matt('#b7e07a'), rnd(-.7, .7), 1.9 + rnd(0, .3), rnd(-.3, .3), 6));
    return fit(g, 3.3);
  }
  function soup() {
    const g = G(); g.add(bowl(1.2, 1.0, '#f6e9d6'));
    g.add(cyl(1.14, 1.14, .05, gloss('#d9481f'), 0, .76, 0, 48));
    g.add(tor(.5, .06, matt('#fff3dc', .4), 0, .8, 0)); g.add(tor(.25, .05, matt('#fff3dc', .4), 0, .8, 0));
    g.add(sph(.25, matt('#3fa34d', .5), .35, .85, -.3, 1.4, .2, .8));
    for (const s of [-1, 1]) { const t = cyl(1.0, 1.0, .3, matt('#d9a05b', .7), 1.5 * s, .55, .5 * s, 3); t.rotation.set(s * .5, 0, s * -.8); g.add(t); const c = cyl(.85, .85, .32, matt('#ffd75e', .4), 1.5 * s, .55, .5 * s, 3); c.rotation.copy(t.rotation); c.scale.set(1, .5, 1); g.add(c); }
    return fit(g, 3.3);
  }

  /* ---------- sweets ---------- */
  function cheesecake() {
    const g = G(), th = Math.PI / 3.2;
    g.add(M(new THREE.CylinderGeometry(1.7, 1.7, .9, 40, 1, false, 0, th), matt('#f6e4b8', .6), 0, .5, 0));
    g.add(M(new THREE.CylinderGeometry(1.72, 1.72, .12, 40, 1, false, 0, th), matt('#5c3216', .8), 0, .98, 0));
    g.add(M(new THREE.CylinderGeometry(1.74, 1.74, .16, 40, 1, false, 0, th), matt('#b8793a', .8), 0, .06, 0));
    g.add(sph(.22, gloss('#e4202f'), 1.2, 1.2, .5, 1, 1.2, 1));
    g.rotation.y = -.5; return fit(g, 3.1);
  }
  function tiramisu() {
    const g = G();
    const L = [['#c99a5b', .3], ['#f5ecd5', .38], ['#a2703c', .3], ['#f5ecd5', .38], ['#4a2a18', .1]]; let y = 0;
    L.forEach(([c, h]) => { g.add(box(1.9, h, 1.9, matt(c, .75), 0, y + h / 2, 0)); y += h; });
    for (let i = 0; i < 50; i++) g.add(sph(.03, matt('#3a2012'), rnd(-.9, .9), y + .02, rnd(-.9, .9)));
    g.add(sph(.2, matt('#3fa34d'), .5, y + .12, .3, 1.3, .35, .8));
    g.add(plate(2.4)); return fit(g, 3);
  }
  function brownie() {
    const g = G();
    for (let i = 0; i < 2; i++) { const b = G(); b.add(box(1.8, .5, 1.8, matt('#3b2316', .7), 0, .25, 0)); b.add(box(1.8, .18, 1.8, matt('#9bc866', .55), 0, .59, 0));
      for (let k = 0; k < 4; k++) b.add(box(1.7, .03, .06, gloss('#ffffff'), 0, .7, -.6 + k * .4)); b.position.y = i * .78; b.rotation.y = i * .6; g.add(b); }
    for (let i = 0; i < 16; i++) g.add(sph(.05, matt('#6b3f22'), rnd(-1, 1), .06, rnd(-1.2, 1.2)));
    g.add(plate(2.5)); return fit(g, 3);
  }
  function churros() {
    const g = G(), ss = new THREE.Shape(), N = 8;
    for (let i = 0; i < N * 2; i++) { const a = i / (N * 2) * 6.283, r = i % 2 ? .2 : .3; i ? ss.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ss.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    const eg = new THREE.ExtrudeGeometry(ss, { depth: 2.3, bevelEnabled: false }), cm = P('#d99a45', { roughness: .8 });
    [[-.55, 0, -.5], [.05, .35, -.3], [.6, 0, -.55], [.05, 0, .2]].forEach(([x, y, r], i) => { const c = M(eg, cm, x, .32 + y, 0); c.rotation.y = Math.PI / 2 + r * .4; c.position.z = (i % 2) * .25; c.position.y = .32 + (i === 1 ? .55 : 0); g.add(c); });
    for (let i = 0; i < 60; i++) g.add(sph(.03, matt('#f3e6d0'), rnd(-1.1, 1.1), .6 + rnd(0, .5), rnd(-.5, .7)));
    g.add(M(new THREE.LatheGeometry(V2([[0, 0], [.4, 0], [.55, .1], [.65, .6], [.58, .6], [.5, .15], [0, .15]]), 32), cer('#ffffff'), 1.9, 0, .3)); g.add(cyl(.55, .55, .04, gloss('#2e150a'), 1.9, .5, .3, 24));
    return fit(g, 3.4);
  }
  function gelato() {
    const g = G();
    const cone = new THREE.Mesh(new THREE.ConeGeometry(.8, 2.1, 32), matt('#dba45e', .75)); cone.rotation.x = Math.PI; cone.position.y = .05; g.add(cone);
    for (let i = 0; i < 5; i++) { const t = tor(.2 + i * .13, .018, matt('#a8702f'), 0, -.7 + i * .35, 0); g.add(t); }
    g.add(sph(1.0, matt('#ffb6cf', .45), 0, 1.35, 0, 1, .95, 1));
    g.add(tor(.95, .12, matt('#ffa5c3', .45), 0, 1.05, 0));
    for (let i = 0; i < 26; i++) { const th = rnd(.1, 1.2), ph = rnd(0, 6.28); const s = cyl(.02, .02, .13, matt(['#ffffff', '#ffe14d', '#7fd6ff', '#b69cff'][i % 4]), Math.sin(th) * Math.cos(ph) * .98, 1.35 + Math.cos(th) * .95, Math.sin(th) * Math.sin(ph) * .98, 6); s.rotation.set(rnd(0, 3), 0, rnd(0, 3)); g.add(s); }
    g.rotation.z = .12; return fit(g, 3.3);
  }

  return {
    'Espresso': espresso, 'Americano': americano, 'Flat White': flatWhite, 'Cappuccino': cappuccino, 'Spanish Latte': spanish, 'Mocha': mocha, 'Pour-over': carafe, 'Affogato': affogato,
    'Iced Latte': icedLatte, 'Cold Brew': coldBrew, 'Taro Cream Cold Brew': taro, 'Strawberry Milk': strawberryMilk, 'Lemon Honey Soda': lemonSoda, 'Peach Iced Tea': peachTea,
    'Almond Croissant': almondCroissant, 'Butter Croissant': butterCroissant, 'Cinnamon Roll': cinnamonRoll, 'Pistachio Danish': danish, 'Blueberry Muffin': muffin, 'Banana Bread': bananaBread, 'Chocolate Chip Cookie': cookie,
    'Avocado Toast': avocadoToast, 'Eggs Benedict': benedict, 'Shakshuka': shakshuka, 'Granola Bowl': granola, 'French Toast': frenchToast, 'Breakfast Burrito': burrito,
    'Pesto Melt': pestoMelt, 'Crispy Chicken Sandwich': chickenSandwich, 'Truffle Mac & Cheese': mac, 'Caesar Salad': caesar, 'Loaded Fries': fries, 'Tomato Soup & Toastie': soup,
    'Basque Cheesecake': cheesecake, 'Tiramisu': tiramisu, 'Matcha Brownie': brownie, 'Churros': churros, 'Gelato Scoop': gelato,
  };
};
