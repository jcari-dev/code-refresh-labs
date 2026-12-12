var e=`function rangeSums(nums: number[], ranges: number[][]): number[] {
  const totals: number[] = [0];
  for (const n of nums) totals.push(totals[totals.length - 1] + n);
  return ranges.map(([start, end]) => totals[end + 1] - totals[start]);
}
`;export{e as default};