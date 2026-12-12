var e=`function sortedDirection(nums) {
  const pairs = nums.slice(1).map((b, i) => [nums[i], b]);
  if (pairs.every(([a, b]) => a <= b)) return 1;
  if (pairs.every(([a, b]) => a >= b)) return -1;
  return 0;
}
`;export{e as default};