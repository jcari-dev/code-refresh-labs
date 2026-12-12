var e=`def split_list_in_half_interpolated(nums: list[int]) -> tuple[list[float], list[float]]:
    mid = len(nums) // 2
    if len(nums) % 2 == 0:
        return nums[:mid], nums[mid:]
    half = nums[mid] / 2
    return nums[:mid] + [half], [half] + nums[mid + 1:]
`;export{e as default};