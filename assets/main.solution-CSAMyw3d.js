var e=`function removeNegatives(numbers: number[]): number[] {
  for (let i = numbers.length - 1; i >= 0; i--) {
    if (numbers[i] < 0) {
      numbers.splice(i, 1);
    }
  }
  return numbers;
}
`;export{e as default};