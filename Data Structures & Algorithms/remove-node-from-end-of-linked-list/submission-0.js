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
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        let ptr1 = head, ptr2 = head, prev = null;
        while(ptr1){
            ptr1 = ptr1.next;
            if(n){
                n = n - 1;
            } else {
                prev = ptr2;
                ptr2 = ptr2.next;
            }
        }
        if(prev){
            prev.next = ptr2.next;
        } else {
            return head.next;
        }
        return head;
    }
}
