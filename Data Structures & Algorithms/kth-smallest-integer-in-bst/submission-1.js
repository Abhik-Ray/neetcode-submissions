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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        let result = null;
        const check = (node) => {
            if(!node || result) return;
            check(node.left);
            k--;
            if(k === 0) {result = node.val; return;};
            check(node.right);
        }
        check(root);
        return result;
    }
}
