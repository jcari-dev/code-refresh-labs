var e=`function digitsSum(n) {
  const digits = [...String(Math.abs(n))].map(Number);
  if (n < 0) digits[0] = -digits[0];
  return digits.reduce((total, d) => total + d, 0);
}
`;export{e as default};