var e=`from itertools import groupby


def count_occurrences(nums: list[int]) -> list[list[int]]:
    return [[n, len(list(run))] for n, run in groupby(nums)]
`;export{e as default};