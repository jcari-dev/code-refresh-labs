var e=`function returnMostFrequentElement(nums) {
  const counts = new Map();
  for (const n of nums) counts.set(n, (counts.get(n) ?? 0) + 1);
  let best = nums[0];
  for (const [n, count] of counts) if (count > counts.get(best)) best = n;
  return best;
}
`;export{e as default};