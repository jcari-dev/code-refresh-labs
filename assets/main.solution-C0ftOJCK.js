var e=`def has_pair_with_sum(nums: list[int], target: int) -> bool:
    left, right = 0, len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total == target:
            return True
        if total < target:
            left += 1
        else:
            right -= 1
    return False
`;export{e as default};