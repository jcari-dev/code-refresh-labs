var e=`function nextBigger(nums) {
  const result = nums.map(() => -1);
  const waiting = [];
  nums.forEach((n, i) => {
    while (waiting.length && nums[waiting[waiting.length - 1]] < n) {
      result[waiting.pop()] = n;
    }
    waiting.push(i);
  });
  return result;
}
`;export{e as default};