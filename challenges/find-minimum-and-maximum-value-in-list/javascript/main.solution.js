function findMinMaxValueInList(nums) {
  return nums.length ? [Math.min(...nums), Math.max(...nums)] : [];
}
