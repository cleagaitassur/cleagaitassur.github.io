// Each menu scrap plays a recorded piano note
const notes = {
  'read.html': new Audio('note-e.mp3'),
  'listen.html': new Audio('note-g.mp3'),
  'watch.html': new Audio('note-d.mp3')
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
