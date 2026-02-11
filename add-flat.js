function sumNestedArray(nestedArray){
    let sumOfArray = nestedArray.flat(Infinity)
    let final = sumOfArray.filter(function (element) {
        return typeof element === 'number';
    }).reduce(function (x, y) {
        return x + y; 
    }, 0);
    return final;
}

console.log(sumNestedArray([10, [5, "broken", 3], [[2, 4], "empty"]])) //24
