var e=`function bestSumOfK(nums, k) {
  if (nums.length < k) return null;
  let total = 0;
  for (let i = 0; i < k; i++) total += nums[i];
  let best = total;
  for (let i = k; i < nums.length; i++) {
    total += nums[i] - nums[i - k];
    best = Math.max(best, total);
  }
  return best;
}
`;export{e as default};