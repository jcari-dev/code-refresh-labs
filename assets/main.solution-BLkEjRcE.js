var e=`def sorted_direction(nums: list[int]) -> int:
    pairs = list(zip(nums, nums[1:]))
    if all(a <= b for a, b in pairs):
        return 1
    if all(a >= b for a, b in pairs):
        return -1
    return 0
`;export{e as default};