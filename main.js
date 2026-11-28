// Fade sections in as they enter the viewport.
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
// Stagger siblings so groups (hero lines, steps) cascade instead of popping together.
document.querySelectorAll('.reveal').forEach((el) => {
  const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
  el.style.transitionDelay = `${siblings.indexOf(el) * 110}ms`;
  io.observe(el);
});

// Gentle, eased parallax on the hero mockup. Each layer drifts at its own rate
// and is interpolated toward its target every frame, so motion never jumps.
const layers = [...document.querySelectorAll('[data-depth]')].map((el) => ({
  el, depth: parseFloat(el.dataset.depth), y: 0,
}));
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
if (layers.length && !reduce.matches) {
  const tick = () => {
    const s = Math.min(window.scrollY, 1200);
    for (const l of layers) {
      const target = s * l.depth;
      l.y += (target - l.y) * 0.09;
      if (Math.abs(target - l.y) > 0.05) l.el.style.translate = `0 ${l.y.toFixed(2)}px`;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// Demo form. Not connected to a backend yet: set FORM_ENDPOINT to a form
// service URL (Formspree, Basin, your own API) to receive submissions.
const FORM_ENDPOINT = '';
const form = document.querySelector('[data-form]');
const note = document.querySelector('[data-form-note]');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  if (!form.email.checkValidity()) { form.email.reportValidity(); return; }
  if (FORM_ENDPOINT) {
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email }),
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
