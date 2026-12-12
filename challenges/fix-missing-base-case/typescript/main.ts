function countDigits(n: number): number {
  if (n === 0) return 0;
  return 1 + countDigits(Math.floor(n / 10));
}
