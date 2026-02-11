let mathObj = {
    abs: function(a){
        return Math.abs(a);
    },
    isEven: function(a){
        return a % 2 === 0; 
    },
    isOdd: function(a){
        return a % 2 !== 0;
    },
    isStrictlyPositive: function(a){
        return a > 0; 
    },
    min: function(a, b){
        return Math.min(a, b);
    },
    max: function(a, b){
        return Math.max(a, b);
    }
}
