// code to seperate digits in an array to make each value one digit
/*
let nums = [7, 1, 3, 9];
let answer = [];

var separateDigits = function (nums) {
  nums.forEach((element) => {
    let arr = [];
    while (element >= 1) {
      arr.push(Math.floor(element % 10));
      element = element / 10;
    }
    arr = arr.reverse();
    arr.forEach((i) => {
      answer.push(i);
    });
  });
};

separateDigits(nums);
console.log(answer);
*/

// code to merge to arrays then find the median of their elements
/*
let nums1 = [1, 2];
let nums2 = [3, 4];

var findMedianSortedArrays = function (nums1, nums2) {
  let median;
  const merged = [...nums1, ...nums2].sort((a, b) => a - b);
  let mid = Math.floor((merged.length - 1) / 2);

  if (merged.length % 2 === 0) {
    median = (merged[mid] + merged[mid + 1]) / 2;
  } else {
    median = merged[mid];
  }
  return median;
};

console.log(findMedianSortedArrays(nums1, nums2));
*/

// code to to convert roman numerals to integers
/*
var romanToInt = function (s) {
  let answer = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "I") {
      answer += 1;
    }
    if (s[i] === "V" && s[i - 1] === "I") {
      answer += 3;
    } else if (s[i] === "V") {
      answer += 5;
    }
    if (s[i] === "X" && s[i - 1] === "I") {
      answer += 8;
    } else if (s[i] === "X") {
      answer += 10;
    }
    if (s[i] === "L" && s[i - 1] === "X") {
      answer += 30;
    } else if (s[i] === "L") {
      answer += 50;
    }
    if (s[i] === "C" && s[i - 1] === "X") {
      answer += 80;
    } else if (s[i] === "C") {
      answer += 100;
    }
    if (s[i] === "D" && s[i - 1] === "C") {
      answer += 300;
    } else if (s[i] === "D") {
      answer += 500;
    }
    if (s[i] === "M" && s[i - 1] === "C") {
      answer += 800;
    } else if (s[i] === "M") {
      answer += 1000;
    }
  }

  return answer;
};

console.log(romanToInt("XIV"));
console.log(romanToInt("III"));
console.log(romanToInt("LVIII"));
console.log(romanToInt("MCMXCIV"));
console.log(romanToInt("V"));
console.log(romanToInt("XX"));
*/

// find the minimum in a rotated array
/*
let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17];

var findMin = (nums) => {
  // check which elemnt is smaller, first or last
  let min = nums[0];
  if (nums[0] >= nums[nums.length - 1]) {
    for (let i = nums.length - 1; i >= 0; i--) {
      if (nums[i] < nums[i - 1]) {
        min = nums[i];
        break;
      }
    }
  }
  return min;
};

console.log(findMin(nums));
console.log(nums.length);
*/

// find the indices of the target in a rotated array

/*
const nums = [4, 5, 6, 7, 0, 1, 2];

const search = (nums, target) => {
  if (nums[nums.length] <= nums[0]) {
    for (let i = nums.length; i > 0; i--) {
      if (nums[i] === target) {
        return i;
      }
    }
  } else {
    for (let i = 0; i <= nums.length; i++) {
      if (nums[i] === target) {
        return i;
      }
    }
  }
  return -1;
};

console.log(search(nums, 4));
*/
