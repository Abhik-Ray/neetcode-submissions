class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let left = 0,
            right = nums.length - 1;
        while (left <= right) {
            const mid = Math.floor((left + right) / 2);
            if (nums[mid] === target) {
                return mid;
            }
            if (nums[mid] >= nums[left]) {
                //left side is sorted
                if (nums[mid] > target && nums[left] <= target) {
                    //target is in the left side
                    right = mid - 1; //normal binary search
                } else {
                    left = mid + 1; //target is in unsorted half, send there
                }
            } else {
                //right side is sorted
                if (nums[mid] < target && nums[right] >= target) {
                    //target is in the sorted half
                    left = mid + 1; //discard unsorted half
                } else {
                    //target is in the unsorted half
                    right = mid - 1; //discard sorted half
                }
            }
        }
        return -1;
    }
}
