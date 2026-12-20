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
  for (const line of lines) m.append(el('div', null, line));
  return m;
};

const stopSpeech = () => {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
};

const speakButton = text => {
  const b = el('button', 'speak', 'Listen');
  b.type = 'button';
  b.setAttribute('aria-pressed', 'false');
  const reset = () => {
    b.textContent = 'Listen';
    b.setAttribute('aria-pressed', 'false');
  };
  b.addEventListener('click', () => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech is not supported in this browser.');
      return;
    }
    if (b.getAttribute('aria-pressed') === 'true') {
      speechSynthesis.cancel();
      reset();
      return;
    }
    const voices = speechSynthesis.getVoices();
    if (voices.length && !voices.some(v => v.lang.toLowerCase().startsWith('zh'))) {
      alert('No Chinese voice is installed in this browser.');
      return;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN';
    u.onend = reset;
    u.onerror = e => {
      reset();
      if (e.error !== 'canceled' && e.error !== 'interrupted') {
        alert(`Text-to-speech failed: ${e.error || 'unknown error'}`);
      }
    };
    try {
      speechSynthesis.speak(u);
      b.textContent = 'Stop';
      b.setAttribute('aria-pressed', 'true');
    } catch (err) {
      alert(`Text-to-speech failed: ${err.message}`);
    }
  });
  return b;
};

const fill = p => {
  stopSpeech();
  const h = el('h2', null, p.title);
  h.id = 'v-title';
  read.replaceChildren(
    h,
    matrix(p.lines),
    el('div', 'rhyme', p.rhyme),
    el('div', 'translation', p.translation),
    speakButton(p.lines.map((l, i) => l + (i % 2 ? '。' : '，')).join('')),
    el('p', null, p.meaning),
    el('p', null, p.significance)
  );
  read.scrollTop = 0;
};

const target = () => {
  const avail = innerHeight * 0.92 - 2 * 30;
  const inset = parseFloat(getComputedStyle(read).top);
  const prev = read.style.cssText;
  read.style.cssText = 'bottom:auto;height:auto;overflow:hidden;';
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
  stopSpeech();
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
let pressInside = false;
dlg.addEventListener('pointerdown', e => {
  pressInside = !!e.target.closest('.unroll');
});
dlg.addEventListener('click', e => {
  if (pressInside) return;
  const r = document.querySelector('.unroll').getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
});
addEventListener('resize', () => {
  if (dlg.open && dlg.classList.contains('open')) paper.style.height = `${target()}px`;
});
