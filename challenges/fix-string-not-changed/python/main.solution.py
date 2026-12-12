def make_slug(title: str) -> str:
    slug = title.lower()
    slug = slug.replace(" ", "-")
    return slug
