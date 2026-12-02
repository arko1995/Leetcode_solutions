const smallestStringWithSwaps = function (s, pairs) {
  const n = s.length;
  const parent = Array.from({ length: n }, (_, i) => i);
  const rank = Array(n).fill(0);

  function find(x) {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(x, y) {
    const rootX = find(x);
    const rootY = find(y);

    if (rootX === rootY) return;

    if (rank[rootX] < rank[rootY]) {
      parent[rootX] = rootY;
    } else if (rank[rootX] > rank[rootY]) {
      parent[rootY] = rootX;
    } else {
      parent[rootY] = rootX;
      rank[rootX]++;
    }
  }

  for (const [x, y] of pairs) {
    union(x, y);
  }

  const groups = new Map();

  for (let i = 0; i < n; i++) {
    const root = find(i);

    if (!groups.has(root)) {
      groups.set(root, []);
    }

    groups.get(root).push(s[i]);
  }

  for (const chars of groups.values()) {
    chars.sort().reverse();
  }

  const result = [];

  for (let i = 0; i < n; i++) {
    result.push(groups.get(find(i)).pop());
  }
  return result.join("");
};

console.log(
  smallestStringWithSwaps("dcab", [
    [0, 3],
    [1, 2],
    [0, 2],
  ]),
);
