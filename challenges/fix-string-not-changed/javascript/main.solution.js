function makeSlug(title) {
  let slug = title.toLowerCase();
  slug = slug.replaceAll(" ", "-");
  return slug;
}
