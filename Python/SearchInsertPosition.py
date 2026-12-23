class Solution:
    def searchInsert(self, nums: list[int], target: int) -> int:

        n = len(nums)

        left = 0
        right = n

        while left < right:
            mid = (left + right) // 2

            if nums[mid] < target:
                left = mid + 1

            else:
                right = mid

        return left


solution = Solution()


print(solution.searchInsert([1, 3, 5, 6], 5))
