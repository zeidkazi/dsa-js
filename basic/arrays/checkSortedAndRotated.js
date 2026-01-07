/*
 https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/description/
*/

/* ======================================================
   MY FIRST TRY (Wrong understanding / partial logic)
   ====================================================== */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var check = function (nums) {
  let breakpoints = 0;

  for (let i = 0; i < nums.length; i++) {
    // checking if order breaks
    // (nums[i] > nums[i+1])
    if (nums[i] > nums[i + 1]) {
      breakpoints++;

      /*
        MY THINKING HERE:
        - in a sorted + rotated array, the breakpoint element
          should be the greatest element
        - so I assumed nums[i] must be >= last element
        - if it is smaller than last element, return false

        ISSUE / MISUNDERSTANDING:
        - nums[i+1] becomes undefined when i == last index
        - array is actually circular, but I was treating it as linear
        - this extra check was unnecessary and incorrect
        - i thought that if its wrapping the breakpoint element will always be greatest (correct logic but wrong way of checking)
      */
      if (nums[i] < nums[nums.length - 1]) {
        return false;
      }
    }
  }

  if (breakpoints > 1) {
    return false;
  }

  return true;
};

/*
  Key mistake:
  - I forgot to compare last element with first
  - Rotation means circular array, not linear
*/

/* ======================================================
   FINAL SOLUTION (Correct understanding)
   ====================================================== */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var check = function (nums) {
  let breakpoints = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > nums[(i + 1) % nums.length]) {
      breakpoints++;
    }
  }
  if (breakpoints > 1) {
    return false;
  }

  return true;
};

/* ======================================================
   QUICK TESTS
   ====================================================== */

console.log(check([3, 4, 5, 1, 2])); // true
console.log(check([1, 2, 3])); // true
console.log(check([2, 1, 3, 4])); // false
console.log(check([1, 1, 1])); // true
