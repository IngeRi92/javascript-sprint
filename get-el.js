function getElementsByTag(tagName){
    let result = [];
    tagName = tagName.toUpperCase();

    function traverse(node){
        if(node.tagName === tagName){
            result.push(node);
        }
        for(let child of node.children){
            traverse(child);
        }
    }
    traverse(document.body);
    return result;
}

function getElementsByClassName(className){
    let result = [];

    function traverse(node){
        if(node.classList && node.classList.contains(className)){
            result.push(node);
        }
        for (let child of node.children){
            traverse(child);
        }
    }
    traverse(document.body);
    return result;
}

function getElementById(id){
    let found;

    function traverse(node){
        if(node.id === id){
            found = node;
            return;
        }
        for(let child of node.children){
            if (!found){
                traverse(child);
            }
        }
    }
    traverse(document.body);
    return found;
}

function getElementsByAttribute(name, value){
    let result = [];

    function traverse(node){
        if(node.hasAttribute && node.hasAttribute(name)){
            if(value === undefined || node.getAttribute(name) === value){
                result.push(node);
            }
        }
        for(let child of node.children){
            traverse(child);
        }
    }
    traverse(document.body);
    return result;
}