var e=`def next_bigger(nums: list[int]) -> list[int]:
    result = [-1] * len(nums)
    waiting: list[int] = []
    for i, n in enumerate(nums):
        while waiting and nums[waiting[-1]] < n:
            result[waiting.pop()] = n
        waiting.append(i)
    return result
`;export{e as default};