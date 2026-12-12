var e=`def balance_point(nums: list[int]) -> int:
    total = sum(nums)
    left = 0
    for i, n in enumerate(nums):
        if left == total - left - n:
            return i
        left += n
    return -1
`;export{e as default};