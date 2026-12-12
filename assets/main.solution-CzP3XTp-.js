var e=`def squares_in_order(nums: list[int]) -> list[int]:
    result = [0] * len(nums)
    left, right = 0, len(nums) - 1
    for spot in range(len(nums) - 1, -1, -1):
        if abs(nums[left]) > abs(nums[right]):
            result[spot] = nums[left] ** 2
            left += 1
        else:
            result[spot] = nums[right] ** 2
            right -= 1
    return result
`;export{e as default};