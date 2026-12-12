class Solution:
    def maxProduct(self, nums: list[int]) -> int:
        m = len(nums)
        nums = sorted(nums)
        largest_val = 10**5

        largest_product = abs(nums[m - 1] * nums[m - 2] * largest_val)
        smallest_product = abs(nums[0] * nums[1] * largest_val)
        large_small_product = abs(nums[0] * nums[m - 1] * largest_val)

        return max(largest_product, smallest_product, large_small_product)


solution = Solution()

print(solution.maxProduct([-5, 7, 0]))
