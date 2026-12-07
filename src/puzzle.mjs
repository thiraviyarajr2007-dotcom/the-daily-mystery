/** Common Ground puzzle engine. Adjacency is orthogonal. */
export const PUZZLES = [
  { id: 'meadow', size: 3, blocked: [], counts: { house: 2, garden: 2, well: 1 } },
  { id: 'stone', size: 3, blocked: [4], counts: { house: 2, garden: 2, well: 1 } },
  { id: 'corner', size: 3, blocked: [0], counts: { house: 2, garden: 2, well: 1 } },
  { id: 'lanes', size: 3, blocked: [1, 7], counts: { house: 2, garden: 2, well: 1 } },
];
export function neighbors(index, size) {
  const row = Math.floor(index / size), col = index % size;
  return [[row-1,col],[row+1,col],[row,col-1],[row,col+1]]
    .filter(([r,c]) => r >= 0 && c >= 0 && r < size && c < size)
    .map(([r,c]) => r * size + c);
}
export function dailyPuzzle(date = new Date()) {
  const day = Math.floor(date.getTime() / 86400000);
  const epoch = Math.floor(Date.UTC(2026, 11, 7) / 86400000);
  const offset = day - epoch;
  return { date: date.toISOString().slice(0, 10), number: offset + 1,
    puzzle: PUZZLES[((offset % PUZZLES.length) + PUZZLES.length) % PUZZLES.length] };
}
export function inspect(puzzle, board) {
  const types = ['house', 'garden', 'well'];
  const validShape = Array.isArray(board) && board.length === puzzle.size ** 2 &&
    board.every((v, i) => (v === null || types.includes(v)) && (!puzzle.blocked.includes(i) || v === null));
  if (!validShape) return { validShape: false, complete: false, houses: false, gardens: false, separated: false, win: false };
  const count = Object.fromEntries(types.map(t => [t, board.filter(v => v === t).length]));
  const withinLimits = types.every(t => count[t] <= puzzle.counts[t]);
  const complete = types.every(t => count[t] === puzzle.counts[t]);
  const each = (type, condition) => board.every((cell, i) => cell !== type || condition(neighbors(i, puzzle.size).map(n => board[n])));
  const houses = each('house', n => n.includes('garden'));
  const gardens = each('garden', n => n.includes('well'));
  const separated = each('house', n => !n.includes('house'));
  return { validShape, withinLimits, complete, houses, gardens, separated, count,
    win: withinLimits && complete && houses && gardens && separated };
}
export function solve(puzzle) {
  const board = Array(puzzle.size ** 2).fill(null), found = [];
  const types = ['house', 'garden', 'well'];
  function visit(i, remaining) {
    if (i === board.length) { if (inspect(puzzle, board).win) found.push([...board]); return; }
    visit(i + 1, remaining);
    if (puzzle.blocked.includes(i)) return;
    for (const type of types) if (remaining[type] > 0) {
      board[i] = type; remaining[type]--; visit(i + 1, remaining); remaining[type]++; board[i] = null;
    }
  }
  visit(0, { ...puzzle.counts });
  return found;
}
