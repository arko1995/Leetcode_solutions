const kthDistinct = function (arr, k) {
  const map = new Map();

  for (let i = 0; i < arr.length; i++) {
    map.set(arr[i], (map.get(arr[i]) || 0) + 1);
  }

  let ans = [];

  for (let [str, freq] of map) {
    if (freq === 1) ans.push(str);
  }

  return ans[k - 1] === undefined ? "" : ans[k - 1];
};

console.log(kthDistinct(["d", "b", "c", "b", "c", "a"], 2));
