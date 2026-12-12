var e=`def flatten(items: list) -> list[int]:
    flat: list[int] = []
    for item in items:
        if isinstance(item, list):
            flat.extend(flatten(item))
        else:
            flat.append(item)
    return flat
`;export{e as default};