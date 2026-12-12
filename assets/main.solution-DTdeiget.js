var e=`def check_if_list_is_sorted(nums: list[int]) -> bool:
    return all(a <= b for a, b in zip(nums, nums[1:]))
`;export{e as default};