const minimumAverageDifference = function (nums) {
  const n = nums.length;
  const totalSum = nums.reduce((a, b) => a + b, 0);
  let leftSum = 0;
  let minDiff = Infinity;
  let minIndex = 0;

  for (let i = 0; i < n; i++) {
    leftSum += nums[i];

    const rightSum = totalSum - leftSum;

    const leftAvg = Math.floor(leftSum / (i + 1));
    const rightAvg = i === n - 1 ? 0 : Math.floor(rightSum / (n - i - 1));

    const diff = Math.abs(leftAvg - rightAvg);

    if (diff < minDiff) {
      minDiff = diff;
      minIndex = i;
    }
  }

  return minIndex;
};
console.log(minimumAverageDifference([2, 5, 3, 9, 5, 3]));
