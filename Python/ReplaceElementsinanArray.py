class Solution:
    def arrayChange(self, nums: list[int], operations: list[list[int]]) -> list[int]:
        map = {}

        for i in range(len(nums)):
            map[nums[i]] = i

        for i in range(len(operations)):
            value, replacement = operations[i]

            index = map.get(value)

            nums[index] = replacement

            map[replacement] = index

        return nums


solution = Solution()

print(solution.arrayChange([1, 2, 4, 6], [[1, 3], [4, 7], [6, 1]]))
