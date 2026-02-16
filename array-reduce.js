function getTotalFromShoppingBasket(basket){
    return basket.reduce((accumulator, currentprice) => accumulator + currentprice.price, 0);
}

function getAverageAge(people){
    if (people.length === 0) return 0;
    return people.reduce((accumulator, current) => accumulator + current.age, 0) / people.length;
}

function concatenateObjects(objects){
        return objects.reduce((accumulator, current) => {
        if (!accumulator[current.key]) {
            accumulator[current.key] = [];
        }
        accumulator[current.key].push(current.value);
        return accumulator;
    }, {});
}
