function filterOutOddNumbers(numbers){
    return numbers.filter(odd => odd % 2 === 0);
}

function filterObjectsByNameLength(people, nameLength){
    return people.filter(person => person.name.length <= nameLength)
}

function compoundFilter(products){
    return products.filter(product => 
        product.code.length > 5 &&
        !product.category.includes("special") &&
        product.price > 50 && 
        product.location !== "Underground")
}