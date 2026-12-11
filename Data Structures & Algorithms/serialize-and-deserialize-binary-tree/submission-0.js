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

class Codec {
    /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */
    serialize(root) {
        let data = [];
        const dfs = (node) => {
            data.push(node?.val ?? null);
            if(!node) return;
            dfs(node.left);
            dfs(node.right);
        }
        dfs(root);
        console.log(data);
        return JSON.stringify(data);
    }

    /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
    deserialize(data) {
        let index = 0;
        data = JSON.parse(data);
        function build(){
            if(index >= data.length || data[index] === null){
                index++;
                return null;
            }
            const node = new TreeNode(data[index++], build(), build());
            return node;
        }
        return build();
    }
}
