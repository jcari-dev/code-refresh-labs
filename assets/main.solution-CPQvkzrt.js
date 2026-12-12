var e=`def shortest_reaching_total(nums: list[int], target: int) -> int:
    best = 0
    total = 0
    start = 0
    for end, n in enumerate(nums):
        total += n
        while total >= target:
            length = end - start + 1
            if best == 0 or length < best:
                best = length
            total -= nums[start]
            start += 1
    return best
`;export{e as default};