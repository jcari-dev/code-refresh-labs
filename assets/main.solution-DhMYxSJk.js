var e=`function averagesOfK(nums, k) {
  const averages = [];
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total += nums[i];
    if (i >= k) total -= nums[i - k];
    if (i >= k - 1) averages.push(Math.round((total / k) * 100) / 100);
  }
  return averages;
}
`;export{e as default};