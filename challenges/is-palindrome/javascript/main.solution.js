function isPalindrome(s) {
  return s === [...s].reverse().join("");
}
