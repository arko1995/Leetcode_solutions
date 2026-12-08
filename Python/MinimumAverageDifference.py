from math import inf


class Solution:
    def minimumAverageDifference(self, nums: list[int]) -> int:
        n = len(nums)
        total_sum = sum(nums)

        min_diff = inf
        min_index = 0
        left_sum = 0

        for i in range(n):
            left_sum += nums[i]

            right_sum = total_sum - left_sum

            left_avg = left_sum // (i + 1)

            right_avg = 0 if i == n - 1 else right_sum // (n - i - 1)

            diff = abs(right_avg - left_avg)

            if diff < min_diff:

                min_diff = diff
                min_index = i

        return min_index


solution = Solution()


print(solution.minimumAverageDifference([2, 5, 3, 9, 5, 3]))
