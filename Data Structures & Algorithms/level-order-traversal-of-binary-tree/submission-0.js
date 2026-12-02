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
     * @return {number[][]}
     */
    levelOrder(root) {
        if(!root) return [];
        const result = [];
        let level = [root];

        while(level.length > 0){
            const next = [];
            const vals = [];
            for(const node of level){
                vals.push(node.val)
                if (node.left) {
                    next.push(node.left)
                }
                if (node.right) {
                    next.push(node.right)
                }
            }
            result.push(vals);
            level = next;
        }
        return result;
    }
}
