/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxPathSum(root) {
        let res = Number.NEGATIVE_INFINITY;

        const dfs = (node) => {
            if(!node) return 0;

            const leftMax = Math.max(0, dfs(node?.left));
            const rightMax = Math.max(0, dfs(node?.right));

            res = Math.max(res, leftMax + rightMax + node.val);

            return node.val + Math.max(leftMax, rightMax);
        }

        dfs(root);
        return res;
    }
}
