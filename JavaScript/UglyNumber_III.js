const nthUglyNumber = function (n, a, b, c) {
  function GCD(x, y) {
    if (y == 0) return x;

    return GCD(y, x % y);
  }

  function LCM(x, y) {
    return Math.floor((x * y) / GCD(x, y));
  }

  const ab = LCM(a, b);
  const bc = LCM(b, c);
  const ac = LCM(a, c);
  const abc = LCM(ab, c);

  function count(x) {
    return (
      Math.floor(x / a) +
      Math.floor(x / b) +
      Math.floor(x / c) -
      Math.floor(x / ab) -
      Math.floor(x / bc) -
      Math.floor(x / ac) +
      Math.floor(x / abc)
    );
  }

  let left = 1;
  let right = 2 * 10 ** 9;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);

    if (count(mid) < n) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left;
};

nthUglyNumber(3, 2, 3, 5);
