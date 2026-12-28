// Each menu scrap plays its pitch when clicked
let ctx;
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', e => {
  // wait briefly so the note is heard before the page changes
  if (!(e.metaKey || e.ctrlKey || e.shiftKey)) {
    e.preventDefault();
    setTimeout(() => location.href = a.href, 350);
  }
  try {
    ctx = ctx || new AudioContext();
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    o.type = 'triangle';
    o.frequency.value = a.dataset.f;
    g.gain.setValueAtTime(.15, t);
    g.gain.exponentialRampToValueAtTime(.001, t + 1.2);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + 1.2);
  } catch (e) {}
}));
