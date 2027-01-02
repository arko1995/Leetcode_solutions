const secondHighest = function (s) {
  const set = new Set(s);
  const digits = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

  let ans = [];
  for (let item of set) {
    const candidate = Number(item);

    if (!Number.isNaN(candidate)) ans.push(candidate);
  }

  ans.sort((a, b) => b - a);

  return ans.length >= 2 ? ans[1] : -1;
};

console.log(secondHighest("dfa12321afd"));
