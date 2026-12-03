var isIsomorphic = function (s, t) {
  if (s.length !== t.length) return false;

  const firsString = new Map();
  const secondString = new Map();

  for (let i = 0; i < s.length; i++) {
    const a = s[i];
    const b = t[i];

    if (firsString.has(a) && firsString.get(a) !== b) {
      return false;
    }
    if (secondString.has(b) && secondString.get(b) !== a) return false;

    firsString.set(a, b);
    secondString.set(b, a);
  }
  return true;
};

console.log(isIsomorphic("egg", "add"));
