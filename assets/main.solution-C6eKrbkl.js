var e=`def remove_index_value_from_list(nums: list[int], index: int) -> list[int]:
    result = list(nums)
    if -len(result) <= index < len(result):
        del result[index]
    return result
`;export{e as default};