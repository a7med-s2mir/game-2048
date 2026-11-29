// Pure game logic (no DOM), so it can be unit tested.
const SIZE = 4;
function emptyBoard() { return Array.from({ length: SIZE }, () => Array(SIZE).fill(0)); }
function slideRow(row) {
  const nums = row.filter(Boolean); const out = []; let score = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === nums[i + 1]) { out.push(nums[i] * 2); score += nums[i] * 2; i++; } else out.push(nums[i]);
  }
  while (out.length < SIZE) out.push(0);
  return { row: out, score };
}
function rotate(b) { return b[0].map((_, c) => b.map((r) => r[c]).reverse()); }
function move(board, dir) { // dir: left, up, right, down
  const turns = { left: 0, down: 1, right: 2, up: 3 }[dir];
  let b = board.map((r) => r.slice());
  for (let i = 0; i < turns; i++) b = rotate(b);
  let score = 0; let moved = false;
  b = b.map((r) => { const s = slideRow(r); score += s.score; if (s.row.some((v, i) => v !== r[i])) moved = true; return s.row; });
  for (let i = 0; i < (4 - turns) % 4; i++) b = rotate(b);
  return { board: b, score, moved };
}
function addTile(board, rnd = Math.random) {
  const free = []; board.forEach((r, y) => r.forEach((v, x) => { if (!v) free.push([y, x]); }));
  if (!free.length) return board;
  const [y, x] = free[Math.floor(rnd() * free.length)];
  const b = board.map((r) => r.slice()); b[y][x] = rnd() < 0.9 ? 2 : 4; return b;
}
function canMove(board) { return ['left', 'right', 'up', 'down'].some((d) => move(board, d).moved); }
function hasWon(board) { return board.some((r) => r.some((v) => v >= 2048)); }
if (typeof module !== 'undefined') module.exports = { SIZE, emptyBoard, slideRow, move, addTile, canMove, hasWon };
