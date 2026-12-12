var e=`def whole_sqrt(n: int) -> int:
    low, high = 0, n
    best = 0
    while low <= high:
        mid = (low + high) // 2
        if mid * mid <= n:
            best = mid
            low = mid + 1
        else:
            high = mid - 1
    return best
`;export{e as default};