var e=`function countOccurrences(nums) {
  const pairs = [];
  for (const n of nums) {
    const last = pairs[pairs.length - 1];
    if (last && last[0] === n) last[1]++;
    else pairs.push([n, 1]);
  }
  return pairs;
}
`;export{e as default};