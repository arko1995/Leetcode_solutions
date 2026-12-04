const firstMatchingIndex = function (s) {
  let i = 0;
  let j = s.length - 1;

  while (i <= j) {
    if (s[i] === s[j]) {
      return i;
    }
    i++;
    j--;
  }
  return -1;
};

console.log(firstMatchingIndex("abcacbd"));
