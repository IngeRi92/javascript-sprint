const contentDiv = document.createElement("div");
contentDiv.id = "content";
const paragraph = document.createElement("p");
paragraph.textContent = "code";
contentDiv.appendChild(paragraph);
document.body.appendChild(contentDiv);
const controlsDiv = document.createElement("div");
controlsDiv.className = "controls";

const boldButton = document.createElement("button");
boldButton.id = "bold";
boldButton.textContent = "B";
const italicButton = document.createElement("button");
italicButton.id = "italic";
italicButton.textContent = "I";
const underlineButton = document.createElement("button");
underlineButton.id = "underline";
underlineButton.textContent = "U";
const highlightButton = document.createElement("button");
highlightButton.id = "highlight";
highlightButton.textContent = "Highlight";

controlsDiv.appendChild(boldButton);
controlsDiv.appendChild(italicButton);
controlsDiv.appendChild(underlineButton);
controlsDiv.appendChild(highlightButton);

document.body.appendChild(controlsDiv);

boldButton.addEventListener("click", function(){
    paragraph.classList.toggle("bold");
});
italicButton.addEventListener("click", function(){
    paragraph.classList.toggle("italic");
});
underlineButton.addEventListener("click", function(){
    paragraph.classList.toggle("underline");
});
highlightButton.addEventListener("click", function(){
    contentDiv.classList.toggle("highlight");
});