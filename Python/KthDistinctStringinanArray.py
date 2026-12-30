class Solution:
    def kthDistinct(self, arr: list[str], k: int) -> str:

        map = {}

        for i in range(len(arr)):

            map[arr[i]] = map.get(arr[i], 0) + 1

        ans = []

        for str, freq in map.items():

            if freq == 1:
                ans.append(str)

        return ans[k - 1] if len(ans) >= k else ""


solution = Solution()

print(solution.kthDistinct(["dbty"], k=1))
