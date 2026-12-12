var e=`function mergeTwoLists(nums1, nums2) {
  const merged = [];
  let i = 0;
  let j = 0;
  while (i < nums1.length && j < nums2.length) {
    merged.push(nums1[i] <= nums2[j] ? nums1[i++] : nums2[j++]);
  }
  return [...merged, ...nums1.slice(i), ...nums2.slice(j)];
}
`;export{e as default};