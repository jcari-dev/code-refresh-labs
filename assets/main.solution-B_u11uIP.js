var e=`function splitListInHalfInterpolated(nums) {
  const mid = Math.floor(nums.length / 2);
  if (nums.length % 2 === 0) return [nums.slice(0, mid), nums.slice(mid)];
  const half = nums[mid] / 2;
  return [[...nums.slice(0, mid), half], [half, ...nums.slice(mid + 1)]];
}
`;export{e as default};