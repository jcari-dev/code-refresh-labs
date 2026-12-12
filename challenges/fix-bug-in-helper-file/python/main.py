from words import clean


def count_words(text: str) -> dict[str, int]:
    counts: dict[str, int] = {}
    for word in text.split():
        key = clean(word)
        counts[key] = counts.get(key, 0) + 1
    return counts
