const replaceDigits = function (s) {
  s = s.split("");
  function shift(char, digit) {
    const code = char.charCodeAt(0);
    const nextChar = String.fromCharCode(code + Number(digit));

    return nextChar;
  }

  for (let i = 0; i < s.length; i++) {
    if (i % 2 === 1) {
      s[i] = shift(s[i - 1], s[i]);
    }
  }

  return s.join("");
};

console.log(replaceDigits("a1c1e1"));
