var e=`def count_windows_over(nums: list[int], k: int, limit: int) -> int:
    count = 0
    for start in range(len(nums) - k + 1):
        if sum(nums[start:start + k]) > limit:
            count += 1
    return count
`;export{e as default};