class Solution:
    def replaceDigits(self, s: str) -> str:
        s = list(s)

        def shift(char, digit):
            code = ord(char)

            next_char = chr(code + int(digit))

            return next_char

        for i in range(len(s)):

            if i % 2 == 1:

                s[i] = shift(s[i - 1], s[i])

        return "".join(s)


solution = Solution()

print(solution.replaceDigits("a1c1e1"))
