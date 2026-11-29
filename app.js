(() => {
  const G = { emptyBoard, move, addTile, canMove, hasWon };
  const $ = (id) => document.getElementById(id);
  const boardEl = $('board'); let board, score, best = +localStorage.getItem('best2048') || 0, history = [], won = false, newCells = new Set(), merged = new Set();
  function start() { board = addTile(addTile(G.emptyBoard())); score = 0; history = []; won = false; newCells = new Set(); merged = new Set(); $('over').hidden = true; render(); }
  function render() {
    boardEl.innerHTML = '';
    board.forEach((r, y) => r.forEach((v, x) => {
      const c = document.createElement('div'); const k = y * 4 + x;
      c.className = 'cell' + (v ? ' v' + v : '') + (newCells.has(k) ? ' n' : '') + (merged.has(k) ? ' m' : '');
      c.textContent = v || ''; boardEl.append(c);
    }));
    $('score').textContent = score; best = Math.max(best, score); $('best').textContent = best; localStorage.setItem('best2048', best);
  }
  function act(dir) {
    if (!$('over').hidden) return;
    const r = G.move(board, dir); if (!r.moved) return;
    history.push({ board, score }); if (history.length > 20) history.shift();
    const before = board.flat();
    board = r.board; score += r.score; merged = new Set(); newCells = new Set();
    board.flat().forEach((v, i) => { if (v && v > 2 && r.score && !before.includes(v)) merged.add(i); });
    const withTile = G.addTile(board);
    withTile.flat().forEach((v, i) => { if (v && !board.flat()[i]) { newCells = new Set([i]); } });
    board = withTile; render();
    if (!won && G.hasWon(board)) { won = true; end('You win!'); } else if (!G.canMove(board)) end('Game over');
  }
  function end(t) { $('msg').textContent = t; $('over').hidden = false; }
  document.addEventListener('keydown', (e) => { const d = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' }[e.key]; if (d) { e.preventDefault(); act(d); } });
  let sx, sy; boardEl.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  boardEl.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return; act(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')); });
  $('new').onclick = start; $('retry').onclick = start;
  $('undo').onclick = () => { const h = history.pop(); if (h) { board = h.board; score = h.score; $('over').hidden = true; newCells = new Set(); merged = new Set(); render(); } };
  start();
})();
