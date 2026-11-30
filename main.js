/* Booking link used by every "Book a pilot" and "Book a call" button.
   Paste your Calendly, Cal.com or similar URL here. While it's empty,
   the buttons jump to the final call-to-action section. */
const BOOKING_URL = '';

/* Email for "Contact" and the creator "Apply" links. While it's empty those
   links are hidden so the page never shows a dead link. */
const CONTACT_EMAIL = '';

document.querySelectorAll('[data-contact]').forEach((a) => {
  if (CONTACT_EMAIL) a.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(a.dataset.contact)}`;
  else (a.closest('.hero__note') || a).hidden = true;
});

if (BOOKING_URL) {
  document.querySelectorAll('[data-book]').forEach((a) => {
    a.href = BOOKING_URL;
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ── Bubble nav: grows out of the logo, then floats; hides on fast scroll down ── */
const nav = document.querySelector('[data-nav]');
const pill = document.querySelector('[data-pill]');
document.querySelectorAll('.nav-item').forEach((el, i) => el.style.setProperty('--n', i));
pill.addEventListener('animationend', (e) => { if (e.animationName === 'bubble') pill.classList.add('is-ready'); });
if (reduce) pill.classList.add('is-ready');
let lastY = window.scrollY;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  nav.classList.toggle('is-scrolled', y > 40);
  nav.classList.toggle('is-hidden', y > 600 && y > lastY + 4);
  if (y < lastY - 4 || y < 600) nav.classList.remove('is-hidden');
  lastY = y;
}, { passive: true });

/* ── Split text into word spans ── */
function splitWords(el, cls) {
  const out = [];
  el.childNodes.forEach((n) => {
    if (n.nodeType === 3) {
      n.textContent.split(/(\s+)/).forEach((t) => {
        if (!t) return;
        if (/^\s+$/.test(t)) { out.push(document.createTextNode(' ')); return; }
        const s = document.createElement('span'); s.className = cls; s.textContent = t; out.push(s);
      });
    } else if (n.nodeName === 'BR') {
      out.push(n.cloneNode());
    } else {
      const s = document.createElement('span'); s.className = cls; s.appendChild(n.cloneNode(true)); out.push(s);
    }
  });
  el.replaceChildren(...out);
  return [...el.querySelectorAll('.' + cls)];
}
if (!reduce) {
  document.querySelectorAll('[data-split]').forEach((el) => {
    splitWords(el, 'w').forEach((w, i) => w.style.setProperty('--i', i));
  });
}

/* ── Scroll reveals, staggered among siblings ── */
const targets = document.querySelectorAll('.reveal, [data-inview]');
document.querySelectorAll('.reveal').forEach((el) => {
  const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
  el.style.setProperty('--rd', `${Math.min(sibs.indexOf(el), 4) * 0.1}s`);
});
if (reduce || !('IntersectionObserver' in window)) {
  targets.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  targets.forEach((el) => io.observe(el));
}

/* ── Marquees: duplicate contents so the loop is seamless ── */
document.querySelectorAll('[data-marquee], [data-wall]').forEach((el) => { el.innerHTML += el.innerHTML; });

/* ── Statement: words fill in as you scroll through it ── */
const fill = document.querySelector('[data-fill]');
if (fill) {
  const fillWords = splitWords(fill, 'fw');
  fillWords.forEach((w) => { if (/^views/.test(w.textContent)) w.classList.add('key'); });
  const updateFill = () => {
    const r = fill.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
    const n = Math.round(p * fillWords.length);
    fillWords.forEach((w, i) => w.classList.toggle('on', i < n));
  };
  if (reduce) fillWords.forEach((w) => w.classList.add('on'));
  else { updateFill(); window.addEventListener('scroll', updateFill, { passive: true }); }
}

/* ── Hero stage: eased 3D tilt toward the cursor + per-layer scroll parallax.
      The loop only runs while the stage is on screen. ── */
const stage = document.querySelector('[data-tilt]');
if (stage && !reduce) {
  const layers = [...stage.querySelectorAll('[data-depth]')].map((el) => ({ el, d: parseFloat(el.dataset.depth), y: 0 }));
  const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  let visible = false, running = false;
  if (finePointer) {
    window.addEventListener('mousemove', (e) => {
      const r = stage.getBoundingClientRect();
      tilt.tx = ((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * -7;
      tilt.ty = ((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 9;
    }, { passive: true });
  }
  const frame = () => {
    if (!visible) { running = false; return; }
    tilt.x += (tilt.tx - tilt.x) * 0.06;
    tilt.y += (tilt.ty - tilt.y) * 0.06;
    stage.style.transform = `rotateX(${tilt.x.toFixed(3)}deg) rotateY(${tilt.y.toFixed(3)}deg)`;
    const s = Math.min(window.scrollY, 1200);
    for (const l of layers) {
      l.y += (s * l.d - l.y) * 0.08;
      l.el.style.translate = `0 ${l.y.toFixed(2)}px`;
    }
    requestAnimationFrame(frame);
  };
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !running) { running = true; requestAnimationFrame(frame); }
  }).observe(stage);
}

/* ── Spotlight that follows the cursor on cards ── */
if (finePointer) {
  document.querySelectorAll('.spot').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

/* ── Magnetic buttons ── */
if (!reduce && finePointer) {
  document.querySelectorAll('[data-magnetic]').forEach((b) => {
    b.addEventListener('mousemove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    b.addEventListener('mouseleave', () => { b.style.transform = ''; });
  });
}

/* ── Hero demo: creator reads 3 clips, then edit, QA, coach review, posted ── */
const $ = (s) => document.querySelector(s);
const track = $('[data-track]');
const lines = [...document.querySelectorAll('[data-line]')];
const lineWords = lines.map((l) => splitWords(l.querySelector('[data-words]'), 'wd'));
const timerEl = $('[data-timer]'), takeEl = $('[data-take]'), statusEl = $('[data-status]');
const clipsEl = $('[data-clips]'), meterEl = $('[data-meter]'), qaEl = $('[data-qa]'), reviewEl = $('[data-review]');
const stampEl = $('[data-stamp]'), toastEl = $('[data-toast]');

function focusLine(i) {
  lines.forEach((l, j) => { l.classList.toggle('is-active', j === i); l.classList.toggle('is-done', j < i); });
  track.style.transform = `translateY(${-lines[i].offsetTop + lines[0].offsetTop}px)`;
}
function setClips(n) {
  clipsEl.textContent = `${n} / 3`;
  meterEl.style.width = `${(n / 3) * 100}%`;
  clipsEl.classList.toggle('is-ok', n === 3);
}
function setStatus(state) {
  statusEl.classList.toggle('is-edit', state === 'edit' || state === 'review');
  statusEl.classList.toggle('is-ok', state === 'live');
  statusEl.querySelector('em').textContent = { rec: 'Recording', edit: 'Editing', review: 'In review', live: 'Posted' }[state];
}
function setCheck(el, done, text) {
  el.textContent = done ? text : 'Pending';
  el.classList.toggle('is-ok', done);
}
async function readLine(i) {
  focusLine(i);
  await sleep(650);
  for (const w of lineWords[i]) { w.classList.add('on'); await sleep(200); }
  await sleep(450);
}
async function demo() {
  let seconds = 0;
  setInterval(() => { seconds = (seconds + 1) % 60; timerEl.textContent = `00:${String(seconds).padStart(2, '0')}`; }, 1000);
  await sleep(1200);
  for (;;) {
    lineWords.flat().forEach((w) => w.classList.remove('on'));
    setStatus('rec'); setClips(0); setCheck(qaEl, false); setCheck(reviewEl, false);
    stampEl.classList.remove('is-on');

    for (let i = 0; i < 3; i++) {
      takeEl.textContent = i + 1;
      await readLine(i);
      setClips(i + 1);
    }

    setStatus('edit');
    await sleep(1100);
    setCheck(qaEl, true, 'Passed');
    setStatus('review');
    await sleep(900);
    setCheck(reviewEl, true, 'Approved');
    toastEl.classList.add('is-on');
    await sleep(2000);
    toastEl.classList.remove('is-on');
    setStatus('live');
    stampEl.classList.add('is-on');
    await sleep(3400);
  }
}
if (reduce) {
  lineWords.flat().forEach((w) => w.classList.add('on'));
  focusLine(1); setClips(3); setCheck(qaEl, true, 'Passed'); setCheck(reviewEl, true, 'Approved'); setStatus('live');
} else {
  demo();
}
