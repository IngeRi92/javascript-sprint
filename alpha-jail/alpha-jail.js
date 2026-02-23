const outside = document.createElement("div");
outside.className = "zone outside";
const inside = document.createElement("div");
inside.className = "zone inside";
document.body.appendChild(outside);
document.body.appendChild(inside);
let mouseX = 0;
let mouseY = 0;
let current = null;
let currentZone = "outside";

function setPosition(element, x, y){
    const rect = element.getBoundingClientRect();
    element.style.left = (x - rect.width / 2) + "px";
    element.style.top  = (y - rect.height / 2) + "px";
}

function clamp(value, min, max){
    if (value < min) return min;
    if (value > max) return max;
    return value;
}

function getMousePosInZone(zone){
    const rect = zone.getBoundingClientRect();
    return {
        rect: rect,
        x: mouseX - rect.left,
        y: mouseY - rect.top
    };
}

function mouseIsInJail(){
    const jail = inside.getBoundingClientRect();
    return (
        mouseX > jail.left &&
        mouseX < jail.right &&
        mouseY > jail.top &&
        mouseY < jail.bottom
    );
}
function detachTrappedAtEdge(event) {
    if (!current || !current.classList.contains("trapped")) return;
    if (event && typeof event.clientX === "number") mouseX = event.clientX;
    if (event && typeof event.clientY === "number") mouseY = event.clientY;
    const pos = getMousePosInZone(inside);
    const r = current.getBoundingClientRect();
    const x = clamp(pos.x, r.width / 2, pos.rect.width - r.width / 2);
    const y = clamp(pos.y, r.height / 2, pos.rect.height - r.height / 2);
    inside.appendChild(current);
    current.classList.remove("follow");
    setPosition(current, x, y);
    current = null;
}
inside.addEventListener("mouseleave", detachTrappedAtEdge);
inside.addEventListener("mouseout", (event) => {
    if (!inside.contains(event.relatedTarget)) {
        detachTrappedAtEdge(event);
    }
});
document.addEventListener("mousemove", event => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    const inJail = mouseIsInJail();
    currentZone = inJail ? "inside" : "outside";
    if (!current) return;
    if(inJail){
        current.classList.add("trapped");
        inside.appendChild(current);
        const pos = getMousePosInZone(inside);
        setPosition(current, pos.x, pos.y);
        return;
    }
    if(current.classList.contains("trapped")) {
        const pos = getMousePosInZone(inside);
        const currentRect = current.getBoundingClientRect();
        const halfWidth = currentRect.width / 2;
        const halfHeight = currentRect.height / 2;
        const x = clamp(pos.x, halfWidth, pos.rect.width - halfWidth);
        const y = clamp(pos.y, halfHeight, pos.rect.height - halfHeight);

        inside.appendChild(current);
        current.classList.remove("follow");
        setPosition(current, x, y);

        current = null;
        return;
    }
    const pos = getMousePosInZone(outside);
    setPosition(current, pos.x, pos.y);
});

document.addEventListener("keydown", event =>{
    if (event.key === "Escape"){
        document.querySelectorAll(".character").forEach(element =>{
            element.remove();
        });
        current = null;
        return;
    }
    const isLetter = event.key.length === 1 && event.key >= "a" && event.key <= "z";
    if(!isLetter) return;

    if(current){
        current.classList.remove("follow");
        current = null;
    }
    const char = document.createElement("div");
    char.className = "character follow";
    char.textContent = event.key;
    if(currentZone ==="inside"){
        inside.appendChild(char);
        char.classList.add("trapped");
        const pos = getMousePosInZone(inside);
        setPosition(char, pos.x, pos.y);
    } else {
        outside.appendChild(char);
        const pos = getMousePosInZone(outside);
        setPosition(char, pos.x, pos.y);
    }
    current = char;
});