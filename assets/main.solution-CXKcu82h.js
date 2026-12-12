var e=`function removeIndexValueFromList(nums, index) {
  const i = index < 0 ? index + nums.length : index;
  return nums.filter((_, k) => k !== i);
}
`;export{e as default};