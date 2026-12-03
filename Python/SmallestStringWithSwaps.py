class Solution:
    def smallestStringWithSwaps(self, s: str, pairs: list[list[int]]) -> str:
        n = len(s)
        parent = list(range(n))
        rank = [0] * n

        def find(x):
            if parent[x] != x:
                parent[x] = find(parent[x])
            return parent[x]

        def union(x, y):
            rootX = find(x)
            rootY = find(y)

            if rootX == rootY:
                return

            if rank[rootX] < rank[rootY]:
                parent[rootX] = rootY
            elif rank[rootX] > rank[rootY]:
                parent[rootY] = rootX
            else:
                parent[rootY] = rootX
                rank[rootX] += 1

        for x, y in pairs:
            union(x, y)

        groups = dict()

        for i in range(n):
            root = find(i)

            if root not in groups:
                groups[root] = []

            groups[root].append(s[i])

        for chars in groups.values():
            chars.sort(reverse=True)

        result = []

        for i in range(n):
            result.append(groups[find(i)].pop())

        return "".join(result)


solution = Solution()

solution.smallestStringWithSwaps("dcab", [[0, 3], [1, 2], [0, 2]])
