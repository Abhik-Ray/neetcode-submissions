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
        const idx = new Map();                              // value -> position in inorder
    inorder.forEach((v, i) => idx.set(v, i));

    let pre = 0;                                        // next root to use in preorder

    const build = (lo, hi) => {                         // builds the tree for inorder[lo..hi]
        if (lo > hi) return null;                       // empty range

        const rootVal = preorder[pre++];                // the next root is just the next preorder item
        const k = idx.get(rootVal);                     // O(1), no indexOf

        const left  = build(lo, k - 1);                 // left must be built first
        const right = build(k + 1, hi);

        return new TreeNode(rootVal, left, right);
    };

    return build(0, inorder.length - 1);
    }
}
