const canMakeSubsequence = function (s, t) {
  if (s.length > t.length) {
    return false;
  }

  let i = 0;
  let j = 0;
  let k = 0;

  while (k < s.length && j < t.length) {
    if (s[k] === t[j]) {
      k++;
    }

    k = Math.max(k, i + 1);

    if (s[i] === t[j]) {
      i++;
    }

    j++;
  }

  if (i === s.length) return true;

  return k === s.length;
};

console.log(canMakeSubsequence("cat", "chat"));
