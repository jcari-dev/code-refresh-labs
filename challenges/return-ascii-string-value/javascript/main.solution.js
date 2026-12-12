function returnAsciiStringValue(s) {
  return [...s].map((c) => c.charCodeAt(0)).join("");
}
