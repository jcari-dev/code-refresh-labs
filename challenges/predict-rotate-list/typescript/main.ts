const items: number[] = [1, 2, 3];
items.push(items.shift()!);
console.log(items);
