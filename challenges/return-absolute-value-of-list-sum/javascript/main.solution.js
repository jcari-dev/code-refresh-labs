function absoluteValueOfListSum(nums) {
  return Math.abs(nums.reduce((total, n) => total + n, 0));
}
