const longestSubarray = function (nums) {
  const n = nums.length;

  const prefix = Array(n).fill(1);
  const suffix = Array(n).fill(1);

  for (let i = 1; i < n; i++) {
    if (nums[i] >= nums[i - 1]) {
      prefix[i] = prefix[i - 1] + 1;
    }
  }

  for (let j = n - 2; j >= 0; j--) {
    if (nums[j] <= nums[j + 1]) {
      suffix[j] = suffix[j + 1] + 1;
    }
  }

  const maxInit = Math.max(Math.max(...prefix), Math.max(...suffix));

  let maxLen = Math.min(n, maxInit + 1);

  for (let i = 1; i < n - 1; i++) {
    if (nums[i - 1] <= nums[i + 1])
      maxLen = Math.max(maxLen, prefix[i - 1] + 1 + suffix[i + 1]);
  }

  return maxLen;
};

console.log(longestSubarray([1, 2, 3, 1, 2]));
