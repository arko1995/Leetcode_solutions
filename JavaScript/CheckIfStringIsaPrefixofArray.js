const isPrefixString = function (s, words) {
  let prefixString = "";

  for (const word of words) {
    prefixString += word;

    if (prefixString === s) return true;
  }
  return false;
};

console.log(
  isPrefixString("iloveleetcode", ["i", "love", "leetcode", "apples"]),
);
