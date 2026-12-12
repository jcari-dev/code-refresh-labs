var e=`function hasPairWithSum(nums: number[], target: number): boolean {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    const total = nums[left] + nums[right];
    if (total === target) return true;
    if (total < target) left++;
    else right--;
  }
  return false;
}
`;export{e as default};