var e=`function runningTotal(nums) {
  const totals = [];
  let total = 0;
  for (const n of nums) {
    total += n;
    totals.push(total);
  }
  return totals;
}
`;export{e as default};