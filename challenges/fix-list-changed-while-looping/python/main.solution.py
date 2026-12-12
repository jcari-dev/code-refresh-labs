def remove_negatives(numbers: list[int]) -> list[int]:
    for n in numbers[:]:
        if n < 0:
            numbers.remove(n)
    return numbers
