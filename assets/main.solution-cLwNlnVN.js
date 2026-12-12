var e=`def factorial(n: int) -> int:
    if n < 0:
        return 0
    result = 1
    for k in range(2, n + 1):
        result *= k
    return result
`;export{e as default};