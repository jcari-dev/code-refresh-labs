var e=`function squaresInOrder(nums) {
  const result = new Array(nums.length);
  let left = 0;
  let right = nums.length - 1;
  for (let spot = nums.length - 1; spot >= 0; spot--) {
    if (Math.abs(nums[left]) > Math.abs(nums[right])) {
      result[spot] = nums[left] ** 2;
      left++;
    } else {
      result[spot] = nums[right] ** 2;
      right--;
    }
  }
  return result;
}
`;export{e as default};