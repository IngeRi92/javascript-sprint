let shallowCopy = original;
shallowCopy.hobbies = ["programming","sleeping","eating"]

let deepCopy = Object.assign({}, original);
deepCopy.hobbies = ["programming","sleeping","eating"]
