function makeSlug(title) {
  let slug = title.toLowerCase();
  slug.replaceAll(" ", "-");
  return slug;
}
