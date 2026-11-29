class Solution:
    def canConstruct(self, ransomNote: str, magazine: str) -> bool:
        need = dict()

        for i in range(len(ransomNote)):
            if ransomNote[i] not in need:
                need[ransomNote[i]] = 1
            else:
                need[ransomNote[i]] += 1

        for i in range(len(magazine)):

            if magazine[i] in need:
                need[magazine[i]] -= 1

        for value in need.values():
            if value > 0:
                return False

        return True


solution = Solution()


print(solution.canConstruct("aa", "aab"))
