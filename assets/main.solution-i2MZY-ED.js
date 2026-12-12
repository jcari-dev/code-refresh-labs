var e=`function countWindowsOver(nums: number[], k: number, limit: number): number {
  let count = 0;
  for (let start = 0; start <= nums.length - k; start++) {
    let total = 0;
    for (let i = start; i < start + k; i++) total += nums[i];
    if (total > limit) count++;
  }
  return count;
}
`;export{e as default};