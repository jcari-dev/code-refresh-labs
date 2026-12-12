var e=`def same_letters(a: str, b: str) -> bool:
    counts: dict[str, int] = {}
    for ch in a:
        counts[ch] = counts.get(ch, 0) + 1
    for ch in b:
        counts[ch] = counts.get(ch, 0) - 1
    return all(n == 0 for n in counts.values())
`;export{e as default};