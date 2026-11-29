const test = require('node:test'); const assert = require('node:assert/strict');
const { slideRow, move, canMove, hasWon, addTile, emptyBoard } = require('../core');
test('merges equal tiles once per move', () => assert.deepEqual(slideRow([2, 2, 2, 2]), { row: [4, 4, 0, 0], score: 8 }));
test('slides without merging different tiles', () => assert.deepEqual(slideRow([0, 2, 0, 4]).row, [2, 4, 0, 0]));
test('moves right', () => assert.deepEqual(move([[2, 2, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], 'right').board[0], [0, 0, 0, 4]));
test('moves up and down', () => {
  const b = [[0, 0, 0, 0], [0, 0, 0, 0], [2, 0, 0, 0], [2, 0, 0, 0]];
  assert.equal(move(b, 'up').board[0][0], 4); assert.equal(move(b, 'down').board[3][0], 4);
});
test('moved flag is false when nothing changes', () => assert.equal(move([[2, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], 'left').moved, false));
test('game over detection', () => assert.equal(canMove([[2, 4, 2, 4], [4, 2, 4, 2], [2, 4, 2, 4], [4, 2, 4, 2]]), false));
test('win detection', () => { const b = emptyBoard(); b[0][0] = 2048; assert.equal(hasWon(b), true); });
test('addTile adds exactly one tile', () => assert.equal(addTile(emptyBoard()).flat().filter(Boolean).length, 1));
