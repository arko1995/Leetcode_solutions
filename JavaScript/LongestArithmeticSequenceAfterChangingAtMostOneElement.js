const longestArithmetic = function (nums) {
  const n = nums.length;

  const L = Array(n).fill(1);
  const R = Array(n).fill(1);

  if (n <= 2) return n;

  L[1] = 2;
  R[n - 2] = 2;

  for (let i = 2; i < n; i++) {
    if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2]) {
      L[i] = L[i - 1] + 1;
    } else {
      L[i] = 2;
    }
  }

  for (let i = n - 3; i >= 0; i--) {
    if (nums[i] - nums[i + 1] === nums[i + 1] - nums[i + 2]) {
      R[i] = R[i + 1] + 1;
    } else {
      R[i] = 2;
    }
  }

  let max = 2;

  for (let i = 0; i < n; i++) {
    max = Math.max(max, L[i]);

    if (i > 0) {
      max = Math.max(max, L[i - 1] + 1);
    }

    if (i < n - 1) {
      max = Math.max(max, R[i + 1] + 1);
    }

    if (i > 0 && i < n - 1) {
      const d = (nums[i + 1] - nums[i - 1]) / 2;

      if (Number.isInteger(d)) {
        let left = 1;
        let right = 1;

        if (i >= 2 && nums[i - 1] - nums[i - 2] === d) {
          left = L[i - 1];
        }

        if (i + 2 < n && nums[i + 2] - nums[i + 1] === d) {
          right = R[i + 1];
        }

        max = Math.max(max, left + 1 + right);
      }
    }
  }
  return max;
};

console.log(longestArithmetic([9, 7, 5, 10, 1]));
