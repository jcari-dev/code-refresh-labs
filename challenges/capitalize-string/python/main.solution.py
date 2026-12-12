def capitalize_string(s: str) -> str:
    return " ".join(word[:1].upper() + word[1:] for word in s.split(" "))
