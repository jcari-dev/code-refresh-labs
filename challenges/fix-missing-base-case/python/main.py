def count_digits(n: int) -> int:
    if n == 0:
        return 0
    return 1 + count_digits(n // 10)
