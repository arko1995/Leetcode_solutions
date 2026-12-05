class Solution:
    def resultingString(self, s: str) -> str:

        stack = []

        for i in range(len(s)):

            if stack:
                diff = abs(ord(stack[-1]) - ord(s[i]))

                if diff == 1 or diff == 25:
                    stack.pop()
                    continue
            stack.append(s[i])

        return "".join(stack)


solution = Solution()

print(solution.resultingString("adcb"))
