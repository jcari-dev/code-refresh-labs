var e=`def apply_backspaces(text: str) -> str:
    typed: list[str] = []
    for ch in text:
        if ch == "#":
            if typed:
                typed.pop()
        else:
            typed.append(ch)
    return "".join(typed)
`;export{e as default};