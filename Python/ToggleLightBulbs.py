class Solution:
    def toggleLightBulbs(self, bulbs: list[int]) -> list[int]:
        total_bulbs = ["off"] * 100

        for bulb in bulbs:

            total_bulbs[bulb - 1] = "on" if total_bulbs[bulb - 1] == "off" else "off"

        ans = []

        for i in range(len(total_bulbs)):

            if total_bulbs[i] == "on":
                ans.append(i + 1)

        return ans


solution = Solution()

print(solution.toggleLightBulbs([10, 30, 20, 10]))
