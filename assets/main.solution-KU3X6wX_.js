var e=`def best_sum_of_k(nums: list[int], k: int) -> int | None:
    if len(nums) < k:
        return None
    total = sum(nums[:k])
    best = total
    for i in range(k, len(nums)):
        total += nums[i] - nums[i - k]
        best = max(best, total)
    return best
`;export{e as default};