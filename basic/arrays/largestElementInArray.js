/*
to get the largest element from an array[n] 
1. BRUTE FORCE APPROACH : 
- sort the array -> [1,2,3,4....] 
- get the last elem from array -> array[n-1]
T.C. : O(nlogn)

2. OPTIMAL  :
- save the 1st elem of array in a var : maxElem = array[0];
- iterate thru the array and check if any elem is greater than maxElem , 
- if yes update the value of var

*/

const array = [2, 5, 1, 3, 0];

const largestElementInArray = (array) => {
  let largestElement = array[0];
  for (let i = 0; i < array?.length; i++) {
    if (array[i] > largestElement) {
      largestElement = array[i];
    }
  }

  return largestElement;
};

console.log(largestElementInArray(array));
