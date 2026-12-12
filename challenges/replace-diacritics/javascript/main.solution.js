function removeDiacritics(s) {
  return s.normalize("NFD").replace(/\p{M}/gu, "");
}
