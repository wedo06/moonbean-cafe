const gsap = window.gsap, ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
gsap.registerPlugin(ST);
// buttery smooth scroll (Lenis) wired into ScrollTrigger
let lenis = null;
if (window.Lenis && !reduce) {
  lenis = new Lenis({ lerp: .12 });
  lenis.on('scroll', ST.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const jump = y => lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y);

const CFG = window.CONFIG, DISHES = CFG.dishes, CUR = CFG.currency;
const money = n => CUR + (Number.isInteger(n) ? n.toFixed(2) : n.toFixed(2));

/* ---------- helpers ---------- */
function split(el, mode = 'c') {
  const txt = el.textContent, out = [];
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const f = document.createDocumentFragment();
      (mode === 'w' ? n.textContent.split(/(\s+)/) : [...n.textContent]).forEach(p => {
        if (!p.trim()) { f.append(p === ' ' || /\s/.test(p) ? ' ' : ''); return; }
        const s = document.createElement('span'); s.className = mode === 'w' ? 'w' : 'c'; s.textContent = p; out.push(s); f.append(s);
      });
      n.replaceWith(f);
    } else if (n.nodeType === 1) walk(n);
  });
  el.setAttribute('aria-label', txt); walk(el); return out;
}
const toast = (() => { const t = $('#toast'); let h; return m => { t.textContent = m; t.classList.add('show'); clearTimeout(h); h = setTimeout(() => t.classList.remove('show'), 2800); }; })();

/* ---------- prep ---------- */
const heroChars = $$('.hero-title [data-split]').flatMap(l => split(l));
const headChars = $$('.big[data-split]').map(h => ({ h, chars: split(h) }));
const manifestoWords = split($('#manifesto'), 'w');
gsap.set(heroChars, { yPercent: 115, rotate: 8 });
gsap.set('.nav', { yPercent: -160 });
gsap.set('.hero-sub,.hero-cta', { autoAlpha: 0, y: 30 });

/* ---------- 3D (dynamic so the page still works offline) ---------- */
let hero3d = null, menu3d = null, selected = -1, thumbs = null;
const thumbIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && thumbs && !e.target.dataset.done) { const ok = thumbs.draw(e.target.dataset.n, e.target, .6); e.target.dataset.done = ok ? 1 : ''; if (!ok) e.target.classList.add('none'); } }), { rootMargin: '200px' });
const scenesP = (async () => {
  try {
    const mod = await window.loadScenes();
    hero3d = mod.createHero($('#heroCanvas'), (i, tint) => { gsap.to('.hero-bg', { backgroundColor: tint, duration: 1.2, ease: 'power2.out' }); const n = $('#heroName'); if (n) { gsap.fromTo(n, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .7, delay: .3, ease: 'power3.out' }); n.textContent = ['strawberry cloud donut', 'cloud iced matcha', 'heart-art oat latte', 'brown-sugar boba'][i]; } });
    menu3d = mod.createMenu($('#menuCanvas'), DISHES.map(d => d.id));
    thumbs = mod.createThumbs(); $$('.fm-3d').forEach(c => thumbIO.observe(c));
    select(0, true);
    if (introDone) hero3d.intro();
  } catch (e) { console.warn('3D unavailable', e); $('#stage').insertAdjacentHTML('beforeend', '<p style="position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:2rem">3D needs a network connection to load three.js ✿</p>'); }
})();

/* ---------- menu UI ---------- */
const list = $('#list');
DISHES.forEach((d, i) => list.insertAdjacentHTML('beforeend', `<li><button class="row" data-i="${i}"><small>0${i + 1}</small><span>${d.name}</span><span class="dots"></span><span class="p">${money(d.price)}</span></button></li>`));
$('#dots').innerHTML = DISHES.map((d, i) => `<button data-i="${i}" aria-label="${d.name}"></button>`).join('');
$('#dots').addEventListener('click', e => { const b = e.target.closest('button'); b && select(+b.dataset.i); });
$('#tot').textContent = '0' + DISHES.length;

function select(i, first = false) {
  i = (i + DISHES.length) % DISHES.length;
  if (i === selected) return; selected = i;
  const d = DISHES[i];
  menu3d && menu3d.select(i, d.accent);
  $$('.row').forEach((r, k) => r.classList.toggle('on', k === i)); $$('#dots button').forEach((r, k) => r.classList.toggle('on', k === i));
  $('#cur').textContent = '0' + (i + 1);
  document.documentElement.style.setProperty('--accent', d.accent);
  gsap.to('#menu', { '--tint': d.tint, duration: .9, ease: 'power2.out', overwrite: 'auto' });
  const swap = () => {
    $('#iCat').textContent = d.cat; $('#iName').textContent = d.name; $('#iDesc').textContent = d.desc;
    $('#iPrice').textContent = money(d.price); $('#iBadge').textContent = d.badge || ''; $('#iTags').innerHTML = d.tags.map(t => `<span>${t}</span>`).join('');
    $('#word').textContent = d.word;
    gsap.fromTo('#info > *', { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .06, ease: 'expo.out' });
    gsap.fromTo('#word', { yPercent: 40, opacity: 0, scale: .9 }, { yPercent: 0, opacity: 1, scale: 1, duration: 1, ease: 'expo.out' });
  };
  first ? swap() : (gsap.to('#info > *', { y: -20, opacity: 0, duration: .25, stagger: .02, onComplete: swap }), gsap.to('#word', { yPercent: -40, opacity: 0, duration: .25 }));
}
list.addEventListener('click', e => { const b = e.target.closest('.row'); b && select(+b.dataset.i); });
if (fine) list.addEventListener('pointerover', e => { const b = e.target.closest('.row'); b && select(+b.dataset.i); });
$('#next').onclick = () => select(selected + 1); $('#prev').onclick = () => select(selected - 1);
addEventListener('keydown', e => { const r = $('#menu').getBoundingClientRect(); if (r.top < innerHeight * .6 && r.bottom > innerHeight * .4) { if (e.key === 'ArrowRight') select(selected + 1); if (e.key === 'ArrowLeft') select(selected - 1); } });
/* ---------- bag + WhatsApp ordering ---------- */
let bag = []; try { bag = JSON.parse(localStorage.getItem('mb-bag') || '[]'); } catch (e) {}
const count = () => bag.reduce((a, i) => a + i.qty, 0), total = () => bag.reduce((a, i) => a + i.qty * i.price, 0);
function renderBag() {
  const n = count(); $('#bagN').textContent = n;
  $('#dList').innerHTML = bag.map((it, i) => `<li><b>${it.name}</b><span class="pr">${money(it.price * it.qty)}</span><span class="qty"><button data-d="-1" data-i="${i}" aria-label="Less">−</button>${it.qty}<button data-d="1" data-i="${i}" aria-label="More">+</button></span></li>`).join('');
  $('#dTotal').textContent = money(total()); $('#drawer').classList.toggle('has-items', n > 0);
  try { localStorage.setItem('mb-bag', JSON.stringify(bag)); } catch (e) {}
}
function addItem(name, price) {
  const f = bag.find(i => i.name === name); f ? f.qty++ : bag.push({ name, price, qty: 1 }); renderBag();
  [$('#bag')].forEach(b => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
  menu3d && selected >= 0 && DISHES[selected].name === name && menu3d.pop(DISHES[selected].accent);
  toast(`${name} added ✿`);
}
const drawer = (open) => { $('#drawer').classList.toggle('on', open); $('#scrim').classList.toggle('on', open); $('#drawer').setAttribute('aria-hidden', !open); lenis && (open ? lenis.stop() : lenis.start()); };
$('#add').onclick = () => addItem(DISHES[selected].name, DISHES[selected].price);
$('#bag').onclick = () => drawer(true);
$('#dClose').onclick = () => drawer(false); $('#scrim').onclick = () => drawer(false);
addEventListener('keydown', e => e.key === 'Escape' && drawer(false));
$('#dList').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const it = bag[+b.dataset.i]; it.qty += +b.dataset.d; if (it.qty <= 0) bag.splice(+b.dataset.i, 1); renderBag(); });
const wa = text => window.open(`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
$('#dOrder').onclick = () => {
  const lines = bag.map(i => `• ${i.qty}× ${i.name} (${money(i.price * i.qty)})`).join('\n'), nm = $('#dName').value.trim();
  wa(`Hi ${CFG.brand}! I'd like to place an order (${$('#dType').value}):\n${lines}\nTotal: ${money(total())}${nm ? '\nName: ' + nm : ''}`);
  toast('opening WhatsApp — just hit send ✿');
};
renderBag();


/* ---------- full menu ---------- */
(() => {
  const grid = $('#fmGrid'), tabs = $('#fmTabs'), FM = CFG.fullMenu || [];
  const slug = s => s.replace(/[^a-z]+/g, '-');
  $('#fmCur').textContent = CUR;
  tabs.innerHTML = FM.map(c => `<a href="#fm-${slug(c.cat)}">${c.cat}</a>`).join('');
  grid.innerHTML = FM.map(c => `<section class="fm-cat rv" id="fm-${slug(c.cat)}"><header><h3>${c.cat}</h3><small>${c.note}</small></header><ul>${c.items.map((it, i) => `<li><canvas class="fm-3d" width="192" height="192" data-n="${it[0].replace(/"/g, '&quot;')}" aria-hidden="true"></canvas><div class="fm-body"><div class="fm-t"><b>${it[0]}</b>${it[3] ? `<em>${it[3]}</em>` : ''}<span class="fm-dots"></span><span class="fm-p">${money(it[2])}</span></div><div class="fm-d"><span>${it[1]}</span><button class="fm-add" data-n="${it[0].replace(/"/g, '&quot;')}" data-p="${it[2]}" aria-label="Add ${it[0]} to bag">+</button></div></div></li>`).join('')}</ul></section>`).join('');

  // hover / touch: spin the 3D shape live (only the hovered one renders)
  let spinRaf = 0;
  const stopSpin = () => cancelAnimationFrame(spinRaf);
  grid.addEventListener('pointerover', e => {
    const li = e.target.closest('li'); if (!li || !thumbs || li === grid._cur) return; grid._cur = li; stopSpin();
    const c = li.querySelector('.fm-3d'); if (!c) return; const t0 = performance.now();
    const loop = t => { thumbs.draw(c.dataset.n, c, .6 + (t - t0) / 900); spinRaf = requestAnimationFrame(loop); }; spinRaf = requestAnimationFrame(loop);
  });
  grid.addEventListener('pointerout', e => { const li = e.target.closest('li'); if (li && li === grid._cur && !li.contains(e.relatedTarget)) { stopSpin(); grid._cur = null; const c = li.querySelector('.fm-3d'); thumbs && c && thumbs.draw(c.dataset.n, c, .6); } });
  grid.addEventListener('click', e => { const b = e.target.closest('.fm-add'); if (b) addItem(b.dataset.n, +b.dataset.p); });
  tabs.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); const t = $(a.getAttribute('href')); t && (typeof lenis !== 'undefined' && lenis ? lenis.scrollTo(t, { offset: -110 }) : t.scrollIntoView({ behavior: 'smooth' })); });
})();
/* ---------- content from config ---------- */
$('#cAddr').innerHTML = CFG.address.join('<br>');
$('#cPhone').textContent = CFG.phone; $('#cPhone').href = 'tel:' + CFG.phoneHref;
$('#cMail').textContent = CFG.email; $('#cMail').href = 'mailto:' + CFG.email;

/* ---------- loader + intro ---------- */
let introDone = false;
const MSGS = [[0, 'warming up the machine'], [30, 'grinding fresh beans'], [60, 'steaming the oat milk'], [85, 'plating something pretty'], [100, 'ready ✿']];
(function load() {
  lenis && lenis.stop();
  const wordC = split($('.l-word')), liq = $('.liqg'), num = $('#count'), msg = $('#lmsg'), bar = $('.l-bar i');
  gsap.set(wordC, { yPercent: 110 }); gsap.set('.loader', { clipPath: 'circle(150% at 50% 50%)' });
  gsap.to(wordC, { yPercent: 0, duration: 1, stagger: .05, ease: 'expo.out', delay: .2 });
  gsap.from('.cup', { scale: .6, opacity: 0, duration: 1, ease: 'back.out(1.6)' });
  const st = { v: 0 };
  const render = () => { const p = st.v / 100; num.textContent = Math.round(st.v); liq.setAttribute('transform', `translate(0 ${172 - 100 * p})`); bar.style.transform = `scaleX(${p})`; const m = [...MSGS].reverse().find(x => st.v >= x[0]); if (msg.textContent !== m[1]) msg.textContent = m[1]; };
  gsap.to(st, { v: 88, duration: reduce ? .1 : 2.2, ease: 'power1.inOut', onUpdate: render });
  // finish only once fonts + 3D are really ready (max 7s)
  const ready = Promise.all([document.fonts.ready, scenesP.catch(() => {}), new Promise(r => setTimeout(r, reduce ? 0 : 2300))]);
  Promise.race([ready, new Promise(r => setTimeout(r, 7000))]).then(() => gsap.to(st, { v: 100, duration: .6, ease: 'power2.out', overwrite: true, onUpdate: render, onComplete: () => gsap.delayedCall(.35, intro) }));
})();

function intro() {
  document.body.classList.remove('is-loading'); introDone = true; lenis && lenis.start();
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.to('.l-word .c', { yPercent: -110, duration: .6, stagger: .02, ease: 'power3.in' })
    .to('.cup', { scale: 1.2, y: -20, duration: .6, ease: 'power3.in' }, '<')
    .to('.loader', { clipPath: 'circle(0% at 50% 50%)', duration: 1.2, ease: 'expo.inOut' }, '-=.15')
    .to(heroChars, { yPercent: 0, rotate: 0, duration: 1.4, stagger: { each: .035, from: 'start' } }, '-=.8')
    .to('.nav', { yPercent: 0, duration: 1.1 }, '-=1.1')
    .to('.hero-sub,.hero-cta', { autoAlpha: 1, y: 0, duration: 1.1, stagger: .08 }, '-=1')
    .add(() => hero3d && hero3d.intro(), '-=1.2')
    .add(() => { $('.loader').remove(); $('.hero-title').classList.add('ready'); });
  setupScroll();
}

/* ---------- scroll animations ---------- */
function setupScroll() {
  gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { scrub: .2, start: 0, end: 'max' } });
  // hero parallax
  gsap.to('.blob', { yPercent: i => -15 - i * 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  // ===== cinematic section transitions =====
  const vh = innerHeight;
  // hero exit: letters slide out one by one, hero shrinks as the next section rides over it
  // menu card expands to full-bleed; contact does the same
  // 3D dish does a full turn as the menu scrolls through; giant word drifts
  ST.create({ trigger: '.stage', start: 'top bottom', end: 'bottom top', scrub: true, onUpdate: s => menu3d && menu3d.scrollRot(s.progress) });
  gsap.fromTo('#word', { x: '-10%' }, { x: '10%', ease: 'none', scrollTrigger: { trigger: '.stage', start: 'top bottom', end: 'bottom top', scrub: true } });
  // cards rise & straighten while scrubbing
  // active link
  ['menu', 'about', 'contact'].forEach(id => ST.create({ trigger: '#' + id, start: 'top 55%', end: 'bottom 55%', onToggle: s => $$('.links a').forEach(a => a.classList.toggle('active', s.isActive && a.getAttribute('href') === '#' + id)) }));
  // generic reveals
  $$('.rv').forEach(el => gsap.from(el, { y: 36, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }));
  headChars.forEach(({ h, chars }) => { gsap.set(chars, { yPercent: 110, rotate: 6 }); gsap.to(chars, { yPercent: 0, rotate: 0, duration: 1, stagger: .025, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 90%', once: true } }); });
  // stage entrance
  gsap.from('.stage', { y: 60, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.stage', start: 'top 88%', once: true } });
  gsap.from('.list .row', { y: 24, opacity: 0, stagger: .06, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.list', start: 'top 90%', once: true } });
  // manifesto word fill
}

/* ---------- 3D tilt cards ---------- */
if (fine) $$('.tilt').forEach(c => {
  const rx = gsap.quickTo(c, 'rotationX', { duration: .5 }), ry = gsap.quickTo(c, 'rotationY', { duration: .5 });
  gsap.set(c, { transformPerspective: 800 });
  c.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); ry(((e.clientX - b.left) / b.width - .5) * 16); rx(-((e.clientY - b.top) / b.height - .5) * 16); });
  c.addEventListener('pointerleave', () => { rx(0); ry(0); });
});

/* ---------- cursor + magnetic ---------- */
if (fine) {
  const cur = $('.cursor'), mx = gsap.quickTo(cur, 'x', { duration: .25, ease: 'power3' }), my = gsap.quickTo(cur, 'y', { duration: .25, ease: 'power3' });
  addEventListener('pointermove', e => { cur.classList.add('on'); mx(e.clientX); my(e.clientY); });
  document.addEventListener('pointerover', e => cur.classList.toggle('big', !!e.target.closest('a,button,.stage,.row,[data-cursor]')));
  $$('.mag').forEach(b => {
    const x = gsap.quickTo(b, 'x', { duration: .5, ease: 'elastic.out(1,.5)' }), y = gsap.quickTo(b, 'y', { duration: .5, ease: 'elastic.out(1,.5)' });
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .35); y((e.clientY - r.top - r.height / 2) * .5); });
    b.addEventListener('pointerleave', () => { x(0); y(0); });
  });
}

/* ---------- page transitions between sections ---------- */
let busy = false;
$$('[data-nav]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); const t = $(id); if (!t) return; e.preventDefault(); if (busy) return; busy = true;
  $('#curtainLabel').textContent = id === '#home' ? 'moonbean ☾' : id.slice(1);
  gsap.timeline({ onComplete: () => busy = false })
    .set('.curtain', { transformOrigin: '50% 100%' })
    .to('.curtain', { scaleY: 1, duration: .6, ease: 'expo.inOut' })
    .add(() => { jump(id === '#home' ? 0 : t.getBoundingClientRect().top + scrollY); ST.refresh(); history.replaceState(null, '', id); })
    .set('.curtain', { transformOrigin: '50% 0%' })
    .to('.curtain', { scaleY: 0, duration: .7, ease: 'expo.inOut', delay: .2 });
}));

/* ---------- contact ---------- */
(function hours() {
  const H = CFG.hours || [];
  $('#hoursList').innerHTML = H.map(x => `<li><span>${x.label}</span><span>${x.text}</span></li>`).join('');
  const d = new Date(), day = d.getDay(), h = d.getHours() + d.getMinutes() / 60;
  const t = H.find(x => x.days.includes(day)), open = !!t && h >= t.open && h < t.close, el = $('#openNow');
  el.textContent = open ? 'open now' : 'closed'; el.classList.toggle('closed', !open);
  // structured data for search engines, generated from config so it never goes stale
  const D = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'], p = n => String(n % 24).padStart(2, '0') + ':00';
  const ld = { '@context': 'https://schema.org', '@type': 'CafeOrCoffeeShop', name: CFG.brand + ' café & kitchen', url: location.origin + location.pathname,
    telephone: CFG.phoneHref, email: CFG.email, priceRange: '$$', servesCuisine: ['Coffee', 'Bakery', 'Brunch'], hasMenu: location.origin + location.pathname + '#full-menu',
    address: { '@type': 'PostalAddress', streetAddress: CFG.address.join(', ') },
    openingHoursSpecification: H.map(x => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: x.days.map(i => ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][i]), opens: p(x.open), closes: x.close === 24 ? '23:59' : p(x.close) })) };
  const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld); document.head.append(s);
})();
$('#fDate').min = new Date().toISOString().slice(0, 10);
$('#form').addEventListener('submit', e => {
  e.preventDefault(); const name = $('#fName'), date = $('#fDate'); let ok = true;
  name.parentElement.classList.toggle('err', !name.value.trim()); ok = !!name.value.trim();
  if (!date.value) { date.parentElement.classList.add('err'); ok = false; } else date.parentElement.classList.remove('err');
  if (!ok) { gsap.fromTo('.cform', { x: -10 }, { x: 0, duration: .6, ease: 'elastic.out(1,.3)' }); return toast('add your name & date first ✿'); }
  let t = `Hi ${CFG.brand}! I'm ${name.value.trim()} — I'd like to book a table.`;
  t += `\nDate: ${date.value || 'flexible'}\nTime: ${$('#fTime').value}\nGuests: ${$('#fGuests').value}`;
  wa(t); toast('opening WhatsApp — just hit send ✿'); e.target.reset();
});
