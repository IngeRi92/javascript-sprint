const MIN_SIZE = 10;
const MAX_SIZE = 26;
const STEP = 2;
const DEFAULT_SIZE = 14;
let selectedIndex = 0;
let letterDivs = [];

function createLayout(){
    const letterContainer = document.createElement("div");
    letterContainer.className="letter-container";
    for(let i = 0; i < 26; i++){
        const div = document.createElement("div");
        div.className = "letter";
        const letter = String.fromCharCode(65 + i);
        div.textContent = letter;
        div.id = letter.toLocaleLowerCase();
        div.style.fontSize = DEFAULT_SIZE + "px";
        if(i === 0) {
            div.classList.add("selected");
        }
        div.addEventListener("click", function(){
            selectByIndex(i);
        });
        letterDivs.push(div);
        letterContainer.appendChild(div);
    }
    const buttonContainer = document.createElement("div");
    buttonContainer.className = "button-container";
    const prevBtn = document.createElement("button");
    prevBtn.id = "prev";
    prevBtn.textContent = "<";
    const nextBtn = document.createElement("button");
    nextBtn.id = "next";
    nextBtn.textContent = ">";
    const decBtn = document.createElement("button");
    decBtn.id = "decrease";
    decBtn.textContent = "-";
    const incBtn = document.createElement("button");
    incBtn.id = "increase";
    incBtn.textContent = "+";
    buttonContainer.appendChild(prevBtn);
    buttonContainer.appendChild(nextBtn);
    buttonContainer.appendChild(decBtn);
    buttonContainer.appendChild(incBtn);
    document.body.appendChild(letterContainer);
    document.body.appendChild(buttonContainer);
    prevBtn.addEventListener("click", function (){
        selectByIndex(selectedIndex - 1);
    });
    nextBtn.addEventListener("click", function(){
        selectByIndex(selectedIndex + 1);
    });
    decBtn.addEventListener("click", function (){
        changeFontSize(-STEP);
    });
    incBtn.addEventListener("click", function(){
        changeFontSize(STEP);
    });
}

function selectByIndex(newIndex){
    letterDivs[selectedIndex].classList.remove("selected");
    if (newIndex < 0){
        selectedIndex = 25;
    } else if (newIndex > 25){
        selectedIndex = 0;
    } else {
        selectedIndex = newIndex;
    }
    letterDivs[selectedIndex].classList.add("selected");
}

function changeFontSize(delta){
    const selectedDiv = letterDivs[selectedIndex];
    const currentSize = parseInt(selectedDiv.style.fontSize, 10);
    const newSize = currentSize + delta;
    if (newSize < MIN_SIZE || newSize > MAX_SIZE){
        return;
    }
    selectedDiv.style.fontSize = newSize + "px";
}
createLayout();