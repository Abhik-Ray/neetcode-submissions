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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder, inorder) {
        const idx = new Map();
    inorder.forEach((v, i) => idx.set(v, i));

    let pre = 0;

    const build = (lo, hi) => {                         
        if (lo > hi) return null;                       

        const rootVal = preorder[pre++];                
        const k = idx.get(rootVal);                     

        const left  = build(lo, k - 1);                 
        const right = build(k + 1, hi);

        return new TreeNode(rootVal, left, right);
    };

    return build(0, inorder.length - 1);
    }
}
