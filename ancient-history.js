function classifyDate(date){
    const now = Date.now();
    const oneYear = 365 * 24 * 60 * 60 * 1000;

    if (date <= now){
        if (now - date > oneYear){
            return "ancient"
        }
        return "past"
    } else {
        if(date - now > oneYear){
            return "distant future"
        }
        return "future"
    }
}
