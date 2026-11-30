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
     * @return {void}
     */
    reorderList(head) {
        let mid = head, end = head;
        while(end?.next?.next){
            mid = mid.next;
            end = end.next.next;
        }

        const reverseLL = (head) => {
            let ptr1 = head, prev = null;
            while(ptr1){
                const dum = ptr1.next;
                ptr1.next = prev;
                prev = ptr1;
                ptr1 = dum;
            }
            return prev;
        }

        let l1 = head, l2 = reverseLL(mid.next);
        mid.next = null;
        while(l2){
            const l1next = l1.next;
            const l2next = l2.next;
            l1.next = l2;
            l2.next = l1next;
            l1 = l1next;
            l2 = l2next;
        }
        return head;
    }
}
