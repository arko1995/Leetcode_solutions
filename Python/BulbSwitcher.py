import math


class Solution:
    def bulbSwitch(self, n: int) -> int:
        return math.floor(math.sqrt(n))


solution = Solution()


print(solution.bulbSwitch(3))
