const coinChange = function (coins, amount) {
  const dp = Array.from({ length: coins.length }, () =>
    Array(amount + 1).fill(-1),
  );

  function knapsack(i, remainder) {
    if (remainder === 0) return 0;

    if (remainder < 0) return Infinity;
    if (i >= coins.length) return Infinity;

    if (dp[i][remainder] !== -1) return dp[i][remainder];

    const take = 1 + knapsack(i, remainder - coins[i]);
    const skip = knapsack(i + 1, remainder);

    dp[i][remainder] = Math.min(take, skip);

    return dp[i][remainder];
  }

  const result = knapsack(0, amount);

  return result === Infinity ? -1 : result;
};

console.log(coinChange([195, 265, 404, 396], 3239));
