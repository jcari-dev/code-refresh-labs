function returnAsciiSum(s) {
  return [...s].reduce((total, c) => total + c.charCodeAt(0), 0);
}
