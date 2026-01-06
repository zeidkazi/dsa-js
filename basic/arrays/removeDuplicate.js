/* 
  https://leetcode.com/problems/remove-duplicates-from-sorted-array/description/
*/

/* ======================================================
   My SOLUTION 1: Using extra array (works, but not optimal)
   Idea:
   - Build a new array of unique elements
   - Copy them back into nums
   ====================================================== */

/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function (nums) {
  let arr1 = [];

  // build array of unique elements
  for (let i = 0; i < nums.length; i++) {
    let doesExist = 0;

    for (let j = 0; j < arr1?.length; j++) {
      if (arr1[j] == nums[i]) {
        doesExist = 1;
      }
    }

    if (doesExist == 0) {
      arr1.push(nums[i]);
    }
  }

  // insert uniques back into nums (in-place as per question)
  for (let i = 0; i < arr1?.length; i++) {
    nums[i] = arr1[i];
  }

  return arr1.length;
};

/*
  what i did is find the uniques and insert in the nums,
  but this is very time consuming
  (i forgot that the array is sorted)
*/

/* ======================================================
   OPTIMAL ONE (yash with changes)
   ====================================================== */

/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function (nums: number[]) {
  // [1,2,2,2,3,3,3,3,4,4,4]   // always sorted !
  // [1,2,3,4,_,_,_,_,_]       // ans

  let i = 0;
  let k = 0; // count as per ques.

  while (i < nums.length) {
    // 1. current and current ke baad vala equal nahi hain
    //    (mtlb nums[i] unique hai)
    if (nums[i] !== nums[i + 1]) {
      // 2. toh usko inplace change krdo
      nums[k] = nums[i];

      // 3. count badhado
      k++;
    }

    // 4. yeh toh badhega loop ke liye
    i++;
  }

  console.log("k is ", k);
  return [k, nums];
};

/* ======================================================
   MY FINAL CLEAN VERSION (two pointers)
   ====================================================== */

/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function (nums) {
  let uniqueCount = 0;

  for (let i = 0; i < nums.length; i++) {
    // since array is sorted, compare current with next
    if (nums[i] != nums[i + 1]) {
      nums[uniqueCount] = nums[i];
      uniqueCount++;
    }
  }

  return uniqueCount;
};

/* ======================================================
   TESTING
   ====================================================== */

const nums = [1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4];
const result = removeDuplicates(nums);

console.log("result without dups => ", result);
