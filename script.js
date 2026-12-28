// Each menu scrap plays a piano-like note
let ctx;

function playNote(freq) {
  ctx = ctx || new AudioContext();
  ctx.resume();
  const t = ctx.currentTime;
  const out = ctx.createGain();
  out.gain.value = .22;
  out.connect(ctx.destination);

  // A struck string: several overtones, the higher ones quieter and faster to fade
  [1, .5, .28, .16, .09, .05].forEach((level, i) => {
    const n = i + 1;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = freq * n * Math.sqrt(1 + .0004 * n * n);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(level, t + .006);
    g.gain.exponentialRampToValueAtTime(level * .35, t + .18 / n + .05);
    g.gain.exponentialRampToValueAtTime(.0001, t + 2.2 / Math.sqrt(n));
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + 2.3);
  });
}

document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', e => {
  try { playNote(Number(a.dataset.f)); } catch (err) { return; }
  // wait briefly so the note is heard before the page changes
  if (!(e.metaKey || e.ctrlKey || e.shiftKey)) {
    e.preventDefault();
    setTimeout(() => location.href = a.href, 600);
  }
}));
