import poems from './poems.js';

const tiles = document.getElementById('tiles');
const dlg = document.getElementById('viewer');
const paper = document.getElementById('paper');
const read = document.getElementById('read');
const closeBtn = document.getElementById('close');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let lastTile = null;

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};

const matrix = lines => {
  const m = el('div', 'matrix');
  m.setAttribute('role', 'img');
  m.setAttribute('aria-label', lines.join(' '));
  for (const line of lines) {
    const col = el('div');
    for (const ch of line) col.append(el('span', null, ch));
    m.append(col);
  }
  return m;
};

const fill = p => {
  const h = el('h2', null, p.title);
  h.id = 'v-title';
  read.replaceChildren(
    h,
    matrix(p.lines),
    el('div', 'rhyme', p.rhyme),
    el('div', 'translation', p.translation),
    el('p', null, p.meaning),
    el('p', null, p.significance)
  );
  read.scrollTop = 0;
};

const target = () => {
  const avail = innerHeight * 0.92 - 2 * 30;
  const inset = parseFloat(getComputedStyle(read).top);
  const prev = read.style.cssText;
  read.style.cssText = 'bottom:auto;height:auto;overflow:visible;';
  const natural = read.offsetHeight + 2 * inset;
  read.style.cssText = prev;
  return Math.max(160, Math.min(natural, avail));
};

const open = (i, btn) => {
  lastTile = btn;
  fill(poems[i]);
  paper.classList.remove('ready');
  paper.style.height = '0px';
  dlg.showModal();
  void paper.offsetHeight;
  dlg.classList.add('open');
  paper.style.height = `${target()}px`;
  const done = () => {
    paper.classList.add('ready');
    read.focus({ preventScroll: true });
  };
  if (reduce.matches) done();
  else setTimeout(done, 780);
};

const close = () => {
  if (!dlg.open) return;
  paper.classList.remove('ready');
  paper.style.height = '0px';
  dlg.classList.remove('open');
  const finish = () => {
    dlg.close();
    lastTile?.focus();
  };
  if (reduce.matches) finish();
  else setTimeout(finish, 650);
};

poems.forEach((p, i) => {
  const b = el('button', 'tile');
  b.type = 'button';
  b.append(el('span', null, p.title), matrix(p.lines));
  b.addEventListener('click', () => open(i, b));
  const li = el('li');
  li.append(b);
  tiles.append(li);
});

closeBtn.addEventListener('click', close);
dlg.addEventListener('cancel', e => {
  e.preventDefault();
  close();
});
dlg.addEventListener('click', e => {
  const r = document.querySelector('.unroll').getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
});
addEventListener('resize', () => {
  if (dlg.open && dlg.classList.contains('open')) paper.style.height = `${target()}px`;
});
