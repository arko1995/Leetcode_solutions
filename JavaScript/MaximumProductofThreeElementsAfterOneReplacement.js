const maxProduct = function (nums) {
  const m = nums.length;
  const largestVal = 10 ** 5;

  nums.sort((a, b) => a - b);

  const smallestProduct = Math.abs(nums[0] * nums[1] * largestVal);
  const largestProduct = Math.abs(nums[m - 1] * nums[m - 2] * largestVal);
  const largestAndSmallestProduct = Math.abs(
    nums[0] * nums[m - 1] * largestVal,
  );

  const result = Math.max(
    smallestProduct,
    largestProduct,
    largestAndSmallestProduct,
  );

  return result;
};

console.log(maxProduct([-5, 7, 0]));
