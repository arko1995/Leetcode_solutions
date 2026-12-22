const minDeletion = function (s, k) {
  const n = s.length;
  const map = new Map();

  for (let i = 0; i < n; i++) {
    map.set(s[i], (map.get(s[i]) || 0) + 1);
  }

  let count = Array.from(map.values());
  count.sort((a, b) => b - a);

  let sum = 0;

  for (let i = k; i < count.length; i++) {
    sum += count[i];
  }

  return sum;
};

console.log(minDeletion("yyyzz", 1));
