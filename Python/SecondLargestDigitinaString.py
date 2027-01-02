class Solution:
    def secondHighest(self, s: str) -> int:
        set_of_strings = set(s)

        ans = []

        for item in set_of_strings:

            if item.isdigit():
                ans.append(int(item))

        ans.sort(reverse=True)

        return ans[1] if len(ans) >= 2 else -1


solution = Solution()

print(solution.secondHighest("dfa12321afd"))
