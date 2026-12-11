class Solution:
    def canMakeSubsequence(self, s: str, t: str) -> bool:

        if len(s) > len(t):
            return False

        i = 0
        k = 0
        j = 0

        while k < len(s) and j < len(t):
            if s[k] == t[j]:
                k += 1

            k = max(k, i + 1)

            if s[i] == t[j]:
                i += 1

            j += 1

        return k == len(s)


solution = Solution()


print(solution.canMakeSubsequence("cat", "chat"))
