const outside = document.createElement("div");
outside.className = "zone outside";
const inside = document.createElement("div");
inside.className = "zone inside";
document.body.appendChild(outside);
document.body.appendChild(inside);

let mouseX = 0;
let mouseY = 0;
let current = null;

function setPosition(element, x, y){
    const rect = element.getBoundingClientRect();
    element.style.left = (x - rect.width / 2) + "px";
    element.style.top = (y - rect.height / 2) + "px";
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

function getClampedPositionInside(zone, element) {
    const rect = zone.getBoundingClientRect();
    const charRect = element.getBoundingClientRect();
    const halfW = charRect.width / 2;
    const halfH = charRect.height / 2;
    const rawX = mouseX - rect.left;
    const rawY = mouseY - rect.top;
    const x = clamp(rawX, halfW, rect.width - halfW);
    const y = clamp(rawY, halfH, rect.height - halfH);
    return { x, y };
}

function handleMove(event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
    const inJail = mouseIsInJail();
    if (!current) return;
    if (current.classList.contains("trapped")) {
        inside.appendChild(current);
        const pos = getClampedPositionInside(inside, current);
        setPosition(current, pos.x, pos.y);
        if (!inJail) {
            current.classList.remove("follow");
            current = null;
        }
        return;
    }
    if (inJail) {
        current.classList.add("trapped");
        inside.appendChild(current);
        const pos = getClampedPositionInside(inside, current);
        setPosition(current, pos.x, pos.y);
        return;
    }
    const pos = getMousePosInZone(outside);
    setPosition(current, pos.x, pos.y);
}

function detachTrappedCurrent() {
    if (!current || !current.classList.contains("trapped")) return;
    inside.appendChild(current);
    const pos = getClampedPositionInside(inside, current);
    setPosition(current, pos.x, pos.y);
    current.classList.remove("follow");
    current = null;
}

document.addEventListener("mousemove", handleMove);
document.addEventListener("pointermove", handleMove);
window.addEventListener("mousemove", handleMove);
window.addEventListener("pointermove", handleMove);
outside.addEventListener("mousemove", handleMove);
outside.addEventListener("pointermove", handleMove);
inside.addEventListener("mousemove", handleMove);
inside.addEventListener("pointermove", handleMove);
inside.addEventListener("mouseleave", detachTrappedCurrent);
inside.addEventListener("pointerleave", detachTrappedCurrent);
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
    const spawnInside = mouseIsInJail();
    if(spawnInside){
        inside.appendChild(char);
        char.classList.add("trapped");
        const pos = getClampedPositionInside(inside, char);
        setPosition(char, pos.x, pos.y);
    } else {
        outside.appendChild(char);
        const pos = getMousePosInZone(outside);
        setPosition(char, pos.x, pos.y);
    }
    current = char;
})