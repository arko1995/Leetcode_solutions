class Solution:
    def isIsomorphic(self, s: str, t: str) -> bool:

        if len(s) != len(t):
            return False

        mapA = {}
        mapB = {}

        for i in range(len(s)):
            a = s[i]
            b = t[i]

            if a in mapA and mapA[a] != b:
                return False

            if b in mapB and mapB[b] != a:
                return False

            mapA[a] = b
            mapB[b] = a

        return True


solution = Solution()

solution.isIsomorphic("egg", "add")
