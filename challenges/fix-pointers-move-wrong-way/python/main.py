def has_pair_with_sum(nums: list[int], target: int) -> bool:
    left, right = 0, len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total == target:
            return True
        if total < target:
            right -= 1
        else:
            left += 1
    return False
