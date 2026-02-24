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
function setPositionClampedToZone(element, zone, x, y) {
  const zoneRect = zone.getBoundingClientRect();
  const elRect = element.getBoundingClientRect();
  const halfW = elRect.width / 2;
  const halfH = elRect.height / 2;
  const clampedX = clamp(x, halfW, zoneRect.width - halfW);
  const clampedY = clamp(y, halfH, zoneRect.height - halfH);
  setPosition(element, clampedX, clampedY);
}

function updateCurrentZoneFromMouse() {
  const inJail = mouseIsInJail();
  currentZone = inJail ? "inside" : "outside";
  return inJail;
}
function readPointer(event) {
    mouseX = typeof event.clientX === "number" ? event.clientX : event.x;
    mouseY = typeof event.clientY === "number" ? event.clientY : event.y;
}

function detachTrappedCurrentAtEdge() {
    if (!current) return;
    if (!current.classList.contains("trapped")) return;

    const pos = getMousePosInZone(inside);
    inside.appendChild(current);
    current.classList.remove("follow");
    setPositionClampedToZone(current, inside, pos.x, pos.y);
    current = null;
}

function enforceTrappedFollowInvariant() {
    const inJail = mouseIsInJail();
    document.querySelectorAll(".character.trapped.follow").forEach(ch => {
        if (!inJail || ch !== current) {
            const pos = getMousePosInZone(inside);
            inside.appendChild(ch);
            ch.classList.remove("follow");
            setPositionClampedToZone(ch, inside, pos.x, pos.y);
            if (ch === current) current = null;
        }
    });
}

function forceDetachAnyTrappedFollowers() {
    if (mouseIsInJail()) return;

    document.querySelectorAll(".character.trapped.follow").forEach(ch => {
        const pos = getMousePosInZone(inside);
        inside.appendChild(ch);
        ch.classList.remove("follow");
        setPositionClampedToZone(ch, inside, pos.x, pos.y);
        if (ch === current) current = null;
    });
}

document.addEventListener("mousemove", event => {
    readPointer(event);
    const inJail = mouseIsInJail();
    currentZone = inJail ? "inside" : "outside";
    if (!current) {
        enforceTrappedFollowInvariant();
        return;
    }
    if (current.classList.contains("trapped") && !inJail) {
        detachTrappedCurrentAtEdge();
        enforceTrappedFollowInvariant();
        return;
    }
    if (inJail) {
        current.classList.add("trapped");
        inside.appendChild(current);
        const pos = getMousePosInZone(inside);
        setPositionClampedToZone(current, inside, pos.x, pos.y);
        enforceTrappedFollowInvariant();
        return;
    }
    const pos = getMousePosInZone(outside);
    setPosition(current, pos.x, pos.y);
    enforceTrappedFollowInvariant();
    forceDetachAnyTrappedFollowers();
});

inside.addEventListener("mouseleave", event => {
    readPointer(event);
    forceDetachAnyTrappedFollowers();
});

outside.addEventListener("mouseenter", event => {
    readPointer(event);
    forceDetachAnyTrappedFollowers();
});
document.addEventListener("mouseout", event => {
    readPointer(event);
    forceDetachAnyTrappedFollowers();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.querySelectorAll(".character").forEach(element => element.remove());
        current = null;
        return;
    }
    const isLetter = event.key.length === 1 && event.key >= "a" && event.key <= "z";
    if (!isLetter) return;
    if (current && current.classList.contains("trapped") && !mouseIsInJail()) {
        detachTrappedCurrentAtEdge();
    }
    if (current) {
        current.classList.remove("follow");
        current = null;
    }
    const char = document.createElement("div");
    char.className = "character follow";
    char.textContent = event.key;
    const inJailNow = mouseIsInJail();
    if (inJailNow) {
        inside.appendChild(char);
        char.classList.add("trapped");
        const pos = getMousePosInZone(inside);
        setPositionClampedToZone(char, inside, pos.x, pos.y);
    } else {
        outside.appendChild(char);
        const pos = getMousePosInZone(outside);
        setPosition(char, pos.x, pos.y);
    }
    current = char;
    enforceTrappedFollowInvariant();
    forceDetachAnyTrappedFollowers();
});

document.addEventListener("mouseleave", () => {
    if (!current) return;
    if (!current.classList.contains("trapped")) return;

    const pos = getMousePosInZone(inside);
    inside.appendChild(current);
    current.classList.remove("follow");
    setPositionClampedToZone(current, inside, pos.x, pos.y);
    current = null;
});
