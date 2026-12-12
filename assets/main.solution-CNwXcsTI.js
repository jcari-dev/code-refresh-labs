var e=`function wholeSqrt(n) {
  let low = 0;
  let high = n;
  let best = 0;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (mid * mid <= n) {
      best = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return best;
}
`;export{e as default};