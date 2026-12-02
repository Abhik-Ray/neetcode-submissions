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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     */
    lowestCommonAncestor(root, p, q) {
        let ptr = root;
        while(ptr !== null){
            if(p.val === ptr.val) return p;
            if(q.val === ptr.val) return q;
            if((ptr.val < p.val && ptr.val > q.val) || (ptr.val > p.val && ptr.val < q.val)) return ptr;
            if(ptr.val < p.val) {
                ptr = ptr.right;
            } else {
                ptr = ptr.left;
            }
        }
        return root;
    }
}
