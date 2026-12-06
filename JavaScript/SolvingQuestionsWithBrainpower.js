const mostPoints = function (questions) {
  const n = questions.length;
  const dp = Array(n).fill(-1);

  function knapsack(index) {
    if (index >= n) {
      return 0;
    }

    if (dp[index] !== -1) {
      return dp[index];
    }

    const [points, brainpower] = questions[index];

    const take = points + knapsack(index + brainpower + 1);
    const skip = knapsack(index + 1);

    dp[index] = Math.max(take, skip);

    return dp[index];
  }

  return knapsack(0);
};

mostPoints([
  [3, 2],
  [4, 3],
  [4, 4],
  [2, 5],
]);
