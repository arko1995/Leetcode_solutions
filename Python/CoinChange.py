from math import inf


class Solution:
    def coinChange(self, coins: list[int], amount: int) -> int:

        dp = [[-1] * (amount + 1) for _ in range(len(coins))]

        def knapsack(i, remainder):

            if remainder == 0:
                return 0
            if remainder < 0:
                return inf
            if i >= len(coins):
                return inf

            if dp[i][remainder] != -1:
                return dp[i][remainder]

            take = 1 + knapsack(i, remainder - coins[i])
            skip = knapsack(i + 1, remainder)

            dp[i][remainder] = min(take, skip)

            return dp[i][remainder]

        result = knapsack(0, amount)

        return -1 if result == inf else result


solution = Solution()

solution.coinChange([1, 2, 5], 11)
