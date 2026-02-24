const outside = document.createElement("div");
outside.className = "zone outside";
const inside = document.createElement("div");
inside.className = "zone inside";
document.body.appendChild(outside);
document.body.appendChild(inside);
let mouseX = 0;
let mouseY = 0;
let current = null;

function readPointer(event) {
    mouseX = typeof event.clientX === "number" ? event.clientX : event.x;
    mouseY = typeof event.clientY === "number" ? event.clientY : event.y;
}

function clamp(value, min, max) {
    if (value < min) return min;
    if (value > max) return max;
    return value;
}

function setPosition(element, x, y) {
    const rect = element.getBoundingClientRect();
    element.style.left = x - rect.width / 2 + "px";
    element.style.top = y - rect.height / 2 + "px";
}

function getMousePosInZone(zone) {
    const rect = zone.getBoundingClientRect();
    return {
        x: mouseX - rect.left,
        y: mouseY - rect.top
    };
}

function mouseIsInJail() {
    const wallX = outside.getBoundingClientRect().right;
    const jail = inside.getBoundingClientRect();
    return mouseX >= wallX + 5 && mouseX < jail.right && mouseY > jail.top && mouseY < jail.bottom;
}

function setPositionClampedToZone(element, zone, x, y) {
    const zoneRect = zone.getBoundingClientRect();
    const elRect = element.getBoundingClientRect();
    const halfWidth = elRect.width / 2;
    const halfHeight = elRect.height / 2;

    const clampedX = clamp(x, halfWidth, zoneRect.width - halfWidth);
    const clampedY = clamp(y, halfHeight, zoneRect.height - halfHeight);
    setPosition(element, clampedX, clampedY);
}

function detachAtJailEdge(character) {
    if (!character || !character.classList.contains("trapped")) return;

    const pos = getMousePosInZone(inside);
    inside.appendChild(character);
    character.classList.remove("follow");
    setPositionClampedToZone(character, inside, pos.x, pos.y);
}

function cleanupInvalidTrappedFollowers() {
    if (mouseIsInJail()) return;

    document.querySelectorAll(".character.trapped.follow").forEach(character => {
        detachAtJailEdge(character);
        if (character === current) current = null;
    });
}

function forceDetachTrappedFollowers() {
    document.querySelectorAll(".character.trapped.follow").forEach(character => {
        detachAtJailEdge(character);
        if (character === current) current = null;
    });
}

function handlePointerTransition(event) {
    readPointer(event);
    if (event.currentTarget === inside && event.type === "mouseleave") {
        forceDetachTrappedFollowers();
        return;
    }
    if (event.currentTarget === outside && event.type === "mouseenter") {
        forceDetachTrappedFollowers();
        return;
    }
    cleanupInvalidTrappedFollowers();
}

document.addEventListener("mousemove", event => {
    readPointer(event);
    cleanupInvalidTrappedFollowers();
    if (!current) return;
    if (current.classList.contains("trapped") && !mouseIsInJail()) {
        detachAtJailEdge(current);
        current = null;
        return;
    }
    if (mouseIsInJail()) {
        current.classList.add("trapped");
        inside.appendChild(current);
        const pos = getMousePosInZone(inside);
        setPositionClampedToZone(current, inside, pos.x, pos.y);
        return;
    }
    outside.appendChild(current);
    const pos = getMousePosInZone(outside);
    setPosition(current, pos.x, pos.y);
});

inside.addEventListener("mouseleave", handlePointerTransition);
outside.addEventListener("mouseenter", handlePointerTransition);
document.addEventListener("mouseleave", handlePointerTransition);

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.querySelectorAll(".character").forEach(character => character.remove());
        current = null;
        return;
    }
    const isLowerLetter = event.key.length === 1 && event.key >= "a" && event.key <= "z";
    if (!isLowerLetter) return;
    cleanupInvalidTrappedFollowers();
    if (current) {
        current.classList.remove("follow");
        current = null;
    }
    const character = document.createElement("div");
    character.className = "character follow";
    character.textContent = event.key;
    if (mouseIsInJail()) {
        inside.appendChild(character);
        character.classList.add("trapped");
        const pos = getMousePosInZone(inside);
        setPositionClampedToZone(character, inside, pos.x, pos.y);
    } else {
        outside.appendChild(character);
        const pos = getMousePosInZone(outside);
        setPosition(character, pos.x, pos.y);
    }
    current = character;
});

window.addEventListener("blur", cleanupInvalidTrappedFollowers);
