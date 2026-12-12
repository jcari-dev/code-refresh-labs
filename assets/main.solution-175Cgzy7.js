var e=`def range_sums(nums: list[int], ranges: list[list[int]]) -> list[int]:
    totals = [0]
    for n in nums:
        totals.append(totals[-1] + n)
    return [totals[end + 1] - totals[start] for start, end in ranges]
`;export{e as default};