class Solution:
    def longestSubarray(self, nums: list[int]) -> int:
        n = len(nums)

        prefix = [1] * n
        suffix = [1] * n

        for i in range(1, n):

            if nums[i] >= nums[i - 1]:
                prefix[i] = prefix[i - 1] + 1

        for i in range(n - 2, -1, -1):

            if nums[i] <= nums[i + 1]:
                suffix[i] = suffix[i + 1] + 1

        max_init = max(max(prefix), max(suffix))

        max_len = min(n, max_init + 1)

        for i in range(1, n - 1):

            if nums[i - 1] <= nums[i + 1]:

                max_len = max(max_len, prefix[i - 1] + 1 + suffix[i + 1])

        return max_len


solution = Solution()


print(solution.longestSubarray([1, 2, 3, 1, 2]))
