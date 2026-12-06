class Solution:
    def mostPoints(self, questions: list[list[int]]) -> int:
        n = len(questions)
        dp = [-1] * n

        def knapsack(index):
            if index >= n:
                return 0

            if dp[index] != -1:
                return dp[index]

            points, brainpower = questions[index]

            take = points + knapsack(index + brainpower + 1)
            skip = knapsack(index + 1)

            dp[index] = max(take, skip)

            return dp[index]

        return knapsack(0)


solution = Solution()

solution.mostPoints([[1, 1], [2, 2], [3, 3], [4, 4], [5, 5]])
