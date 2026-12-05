const resultingString = function (s) {
  const stack = [s[0]];

  for (let i = 1; i < s.length; i++) {
    if (stack.length > 0) {
      const diff = Math.abs(
        stack[stack.length - 1].charCodeAt() - s[i].charCodeAt(),
      );

      if (diff === 1 || diff === 25) {
        stack.pop();
        continue;
      }
    }
    stack.push(s[i]);
  }

  return stack.join("");
};
console.log(resultingString("abc"));
