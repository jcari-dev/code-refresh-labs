def make_slug(title: str) -> str:
    slug = title.lower()
    slug.replace(" ", "-")
    return slug
