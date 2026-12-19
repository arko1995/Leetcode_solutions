class Solution:
    def longestArithmetic(self, nums: list[int]) -> int:

        n = len(nums)

        if n <= 2:
            return n

        L = [1] * n
        R = [1] * n

        L[1] = 2
        R[n - 2] = 2

        for i in range(2, n):

            if nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2]:
                L[i] = L[i - 1] + 1
            else:
                L[i] = 2

        for i in range(n - 3, -1, -1):

            if nums[i] - nums[i + 1] == nums[i + 1] - nums[i + 2]:
                R[i] = R[i + 1] + 1
            else:
                R[i] = 2

        ans = 2

        for i in range(n):
            ans = max(ans, L[i])

            if i > 0:
                ans = max(ans, L[i - 1] + 1)

            if i < n - 1:
                ans = max(ans, R[i + 1] + 1)

            if i > 0 and i < n - 1:

                diff = nums[i + 1] - nums[i - 1]

                if diff % 2 == 0:
                    d = diff // 2

                    left = 1
                    right = 1

                    if i >= 2 and nums[i - 1] - nums[i - 2] == d:

                        left = L[i - 1]

                    if i + 2 < n and nums[i + 2] - nums[i + 1] == d:

                        right = R[i + 1]

                    ans = max(ans, left + 1 + right)

        return ans


solution = Solution()

print(solution.longestArithmetic([9, 7, 5, 10, 1]))
