var e=`function countDigits(n: number): number {
  if (n < 10) return 1;
  return 1 + countDigits(Math.floor(n / 10));
}
`;export{e as default};