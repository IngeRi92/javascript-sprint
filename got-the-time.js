function printPrettyDate(date){
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const dayName = dayNames[date.getDay()];
    const monthName = monthNames[date.getMonth()];
    const dayOfMonth = date.getDate();
    const year = date.getFullYear();
    let hours = date.getHours();

    let amPm;
    if (hours >= 12){
        amPm = "PM";
    } else {
        amPm = "AM"
    }
    if (hours > 12){
        hours = hours - 12;
    } else {
        hours = 12;
    }

    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    return `Today is ${dayName}, ${monthName} ${dayOfMonth}, ${year}, and the time is ${hours}:${minutes}:${seconds} ${amPm}.`;
}
