// Each menu scrap plays a recorded piano note
const notes = {
  'read.html': new Audio('chord 1.m4a'),
  'listen.html': new Audio('chord 2.m4a'),
  'watch.html': new Audio('chord 3.m4a')
};

document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', e => {
  const note = notes[a.getAttribute('href')];
  if (!note) return;
  note.currentTime = 0;
  note.play().catch(() => {});
  // wait briefly so the note is heard before the page changes
  if (!(e.metaKey || e.ctrlKey || e.shiftKey)) {
    e.preventDefault();
    setTimeout(() => location.href = a.href, 600);
  }
}));
