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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1, list2) {
        let head = new ListNode(), headptr = head;
        while(list1 && list2){
            while(list1?.val <= list2?.val){
                headptr.next = list1;
                headptr = headptr.next;
                list1 = list1.next;
            }
            while(list1?.val >= list2?.val){
                headptr.next = list2;
                headptr = headptr.next;
                list2 = list2.next;
            }
        }
        if(list1){
            headptr.next = list1;
        }
        if(list2){
            headptr.next = list2;
        }
        return head?.next;
    }
}
