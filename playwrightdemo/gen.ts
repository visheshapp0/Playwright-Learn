function printSome<T>(a: T): void{
    console.log("Here is what you wanted to print ... "+a);
}

printSome(<number>9899);

function getFirstElement<T>(arr: T[]): T {
    return arr[0];
}

console.log(getFirstElement<number>([1, 2, 3]));
console.log(getFirstElement<string>(["a", "b", "c"]));
