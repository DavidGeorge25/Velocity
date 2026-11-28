const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
document.querySelectorAll('[data-split]').forEach((el) => {
  splitWords(el, 'w').forEach((w, i) => w.style.setProperty('--i', i));
});

/* ── Scroll reveals, staggered among siblings ── */
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => {
  const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
  el.style.setProperty('--rd', `${sibs.indexOf(el) * 0.12}s`);
  io.observe(el);
});
document.querySelectorAll('[data-inview]').forEach((el) => io.observe(el));

/* ── Marquees: duplicate contents so the loop is seamless ── */
document.querySelectorAll('[data-marquee], [data-wall]').forEach((el) => { el.innerHTML += el.innerHTML; });

/* ── Stats: count toward their value when the band scrolls into view ── */
const countIO = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    countIO.unobserve(e.target);
    e.target.querySelectorAll('[data-count]').forEach((el) => {
      const to = +el.dataset.count, from = +(el.dataset.from || 0);
      if (reduce) { el.textContent = to; return; }
      const t0 = performance.now(), dur = 1800;
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(from + (to - from) * k);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }
}, { threshold: 0.4 });
document.querySelectorAll('.stats').forEach((el) => countIO.observe(el));

/* ── Statement: words fill in as you scroll through it ── */
const fill = document.querySelector('[data-fill]');
const fillWords = splitWords(fill, 'fw');
fillWords.forEach((w) => { if (/^(Sigilia|posted)/.test(w.textContent)) w.classList.add('key'); });
function updateFill() {
  const r = fill.getBoundingClientRect();
  const vh = window.innerHeight;
  const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
  const n = Math.round(p * fillWords.length);
  fillWords.forEach((w, i) => w.classList.toggle('on', i < n));
}
if (reduce) fillWords.forEach((w) => w.classList.add('on'));
else { updateFill(); window.addEventListener('scroll', updateFill, { passive: true }); }

/* ── Hero stage: eased 3D tilt toward the cursor + per-layer scroll parallax ── */
const stage = document.querySelector('[data-tilt]');
const layers = [...document.querySelectorAll('[data-depth]')].map((el) => ({ el, d: parseFloat(el.dataset.depth), y: 0 }));
const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
if (!reduce && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('mousemove', (e) => {
    const r = stage.getBoundingClientRect();
    tilt.tx = ((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * -7;
    tilt.ty = ((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 9;
  });
}
if (!reduce) {
  const frame = () => {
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
  requestAnimationFrame(frame);
}

/* ── Spotlight that follows the cursor on cards ── */
document.querySelectorAll('.spot').forEach((el) => {
  el.addEventListener('mousemove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

/* ── Magnetic buttons ── */
if (!reduce && window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('[data-magnetic]').forEach((b) => {
    b.addEventListener('mousemove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    b.addEventListener('mouseleave', () => { b.style.transform = ''; });
  });
}

/* ── Live teleprompter demo ── */
const track = document.querySelector('[data-track]');
const lines = [...document.querySelectorAll('[data-line]')];
const lineWords = lines.map((l) => splitWords(l.querySelector('[data-words]'), 'wd'));
const $ = (s) => document.querySelector(s);
const timerEl = $('[data-timer]'), takeEl = $('[data-take]'), statusEl = $('[data-status]');
const clipsEl = $('[data-clips]'), meterEl = $('[data-meter]'), noiseEl = $('[data-noise]'), cutEl = $('[data-cut]');
const stampEl = $('[data-stamp]'), toastEl = $('[data-blocked]');

let seconds = 0;
const fmt = (s) => `00:${String(s).padStart(2, '0')}`;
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
  statusEl.classList.toggle('is-edit', state === 'edit');
  statusEl.classList.toggle('is-ok', state === 'live');
  statusEl.querySelector('em').textContent = { rec: 'Recording', edit: 'Editing', live: 'Posted' }[state];
}
function setEdits(done) {
  noiseEl.textContent = done ? 'Removed' : '—';
  cutEl.textContent = done ? '4.2s trimmed' : '—';
  noiseEl.classList.toggle('is-ok', done);
  cutEl.classList.toggle('is-ok', done);
}
async function readLine(i, onWord) {
  focusLine(i);
  await sleep(700);
  for (let k = 0; k < lineWords[i].length; k++) {
    lineWords[i][k].classList.add('on');
    onWord?.(k + 1, lineWords[i].length);
    await sleep(210);
  }
  await sleep(500);
}
async function demo() {
  setInterval(() => { seconds = (seconds + 1) % 60; timerEl.textContent = fmt(seconds); }, 1000);
  await sleep(1900);
  for (;;) {
    lineWords.flat().forEach((w) => w.classList.remove('on'));
    setStatus('rec'); setClips(0); setEdits(false);
    stampEl.classList.remove('is-on');

    for (let i = 0; i < 3; i++) {
      takeEl.textContent = i + 1;
      await readLine(i);
      setClips(i + 1);
    }

    setStatus('edit');
    await sleep(1300);
    setEdits(true);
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
  focusLine(1); setClips(3); setEdits(true); setStatus('live');
} else {
  demo();
}

/* ── Demo form ──
   Not connected yet: set FORM_ENDPOINT to a form service URL (Formspree,
   Basin, your own API) to receive submissions. */
const FORM_ENDPOINT = '';
const form = document.querySelector('[data-form]');
const note = document.querySelector('[data-form-note]');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!form.email.checkValidity()) { form.email.reportValidity(); return; }
  if (FORM_ENDPOINT) {
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: form.email.value.trim() }),
      });
      if (!res.ok) throw new Error(String(res.status));
    } catch {
      note.textContent = 'Something went wrong. Please try again.';
      return;
    }
  }
  form.reset();
  note.textContent = "Thanks — we'll be in touch within a day.";
  note.classList.add('is-done');
});
