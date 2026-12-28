class Solution:
    def minLights(self, lights: list[int]) -> int:

        n = len(lights)

        diff = [0] * (n + 1)

        for i in range(n):

            value = lights[i]

            if value > 0:

                illuminate_start = max(0, i - value)
                illuminate_end = min(n - 1, i + value)

                diff[illuminate_start] += 1
                diff[illuminate_end + 1] -= 1

        for i in range(1, n):

            diff[i] += diff[i - 1]

        count = 0

        i = 0

        while i < n:

            if diff[i] == 0:
                count += 1
                i += 3
            else:
                i += 1

        return count


solution = Solution()


print(solution.minLights([0, 0, 0, 2, 0]))
