from math import inf


class Solution:
    def findFarmland(self, land: list[list[int]]) -> list[list[int]]:
        m = len(land)
        n = len(land[0])

        ans = []

        max_Row = -inf
        max_Col = -inf

        def DFS(r, c):

            nonlocal max_Row
            nonlocal max_Col

            if r < 0 or c < 0 or r >= m or c >= n or land[r][c] != 1:
                return

            land[r][c] = 0

            max_Row = max(max_Row, r)
            max_Col = max(max_Col, c)

            directions = [[-1, 0], [1, 0], [0, -1], [0, 1]]

            for dr, dc in directions:
                DFS(r + dr, c + dc)

        for r in range(m):
            for c in range(n):

                if land[r][c]:

                    max_Row = r
                    max_Col = c

                    DFS(r, c)

                    ans.append([r, c, max_Row, max_Col])

        return ans


solution = Solution()

print(solution.findFarmland([[1, 0, 0], [0, 1, 1], [0, 1, 1]]))
