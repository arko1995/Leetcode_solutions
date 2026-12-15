const findFarmland = function (land) {
  const m = land.length;
  const n = land[0].length;

  const ans = [];

  let maxRow = -Infinity;
  let maxCol = -Infinity;

  function DFS(r, c) {
    if (r >= m || c >= n || r < 0 || c < 0 || land[r][c] !== 1) return;

    land[r][c] = 0;

    maxRow = Math.max(maxRow, r);
    maxCol = Math.max(maxCol, c);

    const directions = [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ];

    for (let [dr, dc] of directions) {
      DFS(r + dr, c + dc);
    }
  }

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (land[r][c] === 1) {
        maxRow = r;
        maxCol = c;

        DFS(r, c);
        ans.push([r, c, maxRow, maxCol]);
      }
    }
  }

  return ans;
};

console.log(
  findFarmland([
    [1, 0, 0],
    [0, 1, 1],
    [0, 1, 1],
  ]),
);
