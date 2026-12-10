const arrayChange = function (nums, operations) {
  const map = new Map(Array());

  for (let i = 0; i < nums.length; i++) {
    map.set(nums[i], i);
  }

  for (let i = 0; i < operations.length; i++) {
    const [value, replacement] = operations[i];

    const index = map.get(value);

    nums[index] = replacement;

    map.delete(value);
    map.set(replacement, index);
  }

  return nums;
};

arrayChange(
  [1, 2, 4, 6],
  [
    [1, 3],
    [4, 7],
    [6, 1],
  ],
);
