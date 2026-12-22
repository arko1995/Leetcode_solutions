class Solution:
    def minDeletion(self, s: str, k: int) -> int:
        n = len(s)
        map = {}

        for i in range(n):

            map[s[i]] = map.get(s[i], 0) + 1

        count = list(map.values())
        count.sort(reverse=True)

        sum = 0

        for i in range(k, len(count)):

            sum += count[i]

        return sum


solution = Solution()

print(solution.minDeletion("aabb", 2))
