class TreeNode:
    def __init__(self, val=0, left=None, right=None) -> None:
        self.val = val
        self.left = left
        self.right = right


class Solution:
    def pathSum(self, root: TreeNode | None, targetSum: int) -> int:

        prefix = {0: 1}
        count = 0

        def DFS(node, prevSum):

            if not node:
                return

            nonlocal count

            current_sum = node.val + prevSum

            count += prefix.get(current_sum - targetSum, 0)
            prefix[current_sum] = prefix.get(current_sum, 0) + 1

            DFS(node.left, current_sum)
            DFS(node.right, current_sum)

            prefix[current_sum] -= 1

        DFS(root, 0)

        return count


solution = Solution()


print(solution.pathSum([10, 5, -3, 3, 2, None, 11, 3, -2, None, 1], 8))
