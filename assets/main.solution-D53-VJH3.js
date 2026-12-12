var e=`function shortestReachingTotal(nums, target) {
  let best = 0;
  let total = 0;
  let start = 0;
  for (let end = 0; end < nums.length; end++) {
    total += nums[end];
    while (total >= target) {
      const length = end - start + 1;
      if (best === 0 || length < best) best = length;
      total -= nums[start];
      start++;
    }
  }
  return best;
}
`;export{e as default};