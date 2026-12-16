// Draws a line of real (uncontracted English) braille for each <div class="braille" data-text="...">.
// The dots are decoration for sighted visitors, so the element stays aria-hidden in the HTML.
(function () {
  const DOTS = {
    a: [1], b: [1, 2], c: [1, 4], d: [1, 4, 5], e: [1, 5], f: [1, 2, 4], g: [1, 2, 4, 5],
    h: [1, 2, 5], i: [2, 4], j: [2, 4, 5], k: [1, 3], l: [1, 2, 3], m: [1, 3, 4],
    n: [1, 3, 4, 5], o: [1, 3, 5], p: [1, 2, 3, 4], q: [1, 2, 3, 4, 5], r: [1, 2, 3, 5],
    s: [2, 3, 4], t: [2, 3, 4, 5], u: [1, 3, 6], v: [1, 2, 3, 6], w: [2, 4, 5, 6],
    x: [1, 3, 4, 6], y: [1, 3, 4, 5, 6], z: [1, 3, 5, 6], capital: [6]
  };
  // A cell is two columns of three dots; drawn row by row: 1 4 / 2 5 / 3 6.
  const ORDER = [1, 4, 2, 5, 3, 6];

  function cell(dots) {
    const el = document.createElement('span');
    el.className = 'braille-cell';
    ORDER.forEach((n) => {
      const dot = document.createElement('span');
      if (dots.includes(n)) dot.className = 'on';
      el.appendChild(dot);
    });
    return el;
  }

  document.querySelectorAll('.braille[data-text]').forEach((line) => {
    let last = null;
    for (const ch of line.dataset.text) {
      if (ch === ' ') { if (last) last.classList.add('word-end'); continue; }
      const lower = ch.toLowerCase();
      if (!DOTS[lower]) continue;
      if (ch !== lower) line.appendChild(cell(DOTS.capital));
      last = line.appendChild(cell(DOTS[lower]));
    }
  });
})();
