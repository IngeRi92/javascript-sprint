function calculateFines(carsInfo){
    const cars = JSON.parse(carsInfo);
    const finesCars = [];
    let totalFines = 0;
    for (let car of cars){
        const reg = car[2];
        const year = car[3];
        const fuel = car[4];
        let fine = 0;

        if(year < 2000){
            fine = 20;
        }
        if(fuel === "diesel" && year < 2015){
            fine = Math.max(fine,10);
        }
        if (fine > 0){
            finesCars.push({reg, year, fuel, fine});
            totalFines += fine;
        }
    }

    return JSON.stringify({totalFines, cars: finesCars});
}
