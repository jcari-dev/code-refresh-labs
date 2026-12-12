var e=`function returnListOfDivisors(n) {
  const divisors = [];
  for (let d = 1; d < n; d++) if (n % d === 0) divisors.push(d);
  return divisors;
}
`;export{e as default};