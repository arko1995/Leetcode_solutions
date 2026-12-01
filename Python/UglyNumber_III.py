class Solution:
    def nthUglyNumber(self, n: int, a: int, b: int, c: int) -> int:

        def GCD(a, b):
            if b == 0:
                return a
            return GCD(b, a % b)

        def LCM(a, b):
            return (a * b) // GCD(a, b)

        ab = LCM(a, b)
        bc = LCM(b, c)
        ac = LCM(a, c)
        abc = LCM(ab, c)

        def count(x):
            return (
                (x // a)
                + (x // b)
                + (x // c)
                - (x // ab)
                - (x // ac)
                - (x // bc)
                + (x // abc)
            )

        left = 1
        right = 2 * 10**9

        while left < right:
            mid = (left + right) // 2

            if count(mid) < n:
                left = mid + 1
            else:
                right = mid

        return left


solution = Solution()


print(solution.nthUglyNumber(4, 2, 3, 4))
