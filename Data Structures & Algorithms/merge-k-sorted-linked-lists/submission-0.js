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
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
        if (lists.length === 0) return null;

        const mergeTwo = (a, b) => {
            const dummy = new ListNode();
            let tail = dummy;
            while (a && b) {
                if (a.val <= b.val) {
                    tail.next = a;
                    a = a.next;
                } else {
                    tail.next = b;
                    b = b.next;
                }
                tail = tail.next;
            }
            tail.next = a || b;
            return dummy.next;
        };

        while (lists.length > 1) {
            const merged = [];
            for (let i = 0; i < lists.length; i += 2) {
                const a = lists[i];
                const b = i + 1 < lists.length ? lists[i + 1] : null;
                merged.push(mergeTwo(a, b));
            }
            lists = merged;
        }
        return lists[0];
    }
}
