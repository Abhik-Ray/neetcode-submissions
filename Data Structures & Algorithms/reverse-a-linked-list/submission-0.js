/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head) {
        let ptr = head, prev = null;
        while(ptr?.next){
            const temp = ptr.next;
            ptr.next = prev;
            prev = ptr;
            ptr = temp;
        }
        if(prev){
            ptr.next = prev;
        }
        return ptr;
    }
}
