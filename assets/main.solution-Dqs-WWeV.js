var e=`function sumMultiples(n) {
  let total = 0;
  for (let k = 1; k <= n; k++) if (k % 3 === 0 || k % 5 === 0) total += k;
  return total;
}
`;export{e as default};