var e=`def digits_sum(n: int) -> int:
    digits = [int(d) for d in str(abs(n))]
    if n < 0:
        digits[0] = -digits[0]
    return sum(digits)
`;export{e as default};