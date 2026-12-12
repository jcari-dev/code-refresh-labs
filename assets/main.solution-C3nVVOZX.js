var e=`def averages_of_k(nums: list[int], k: int) -> list[float]:
    averages: list[float] = []
    total = 0
    for i, n in enumerate(nums):
        total += n
        if i >= k:
            total -= nums[i - k]
        if i >= k - 1:
            averages.append(round(total / k, 2))
    return averages
`;export{e as default};