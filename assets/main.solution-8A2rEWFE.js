var e=`def running_total(nums: list[int]) -> list[int]:
    totals: list[int] = []
    total = 0
    for n in nums:
        total += n
        totals.append(total)
    return totals
`;export{e as default};