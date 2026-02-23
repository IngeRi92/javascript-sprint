const outsideZone = document.createElement('div');
outsideZone.className = 'zone outside';
document.body.appendChild(outsideZone);
const insideZone = document.createElement('div');
insideZone.className = 'zone inside';
document.body.appendChild(insideZone);
const characterHalfSize = 15;
let activeCharacter = null;
let mousePositionX = 0;
let mousePositionY = 0;
const handledEvents = new WeakSet();
const outsideZone = document.createElement('div');
outsideZone.className = 'zone outside';
document.body.appendChild(outsideZone);
const insideZone = document.createElement('div');
insideZone.className = 'zone inside';
document.body.appendChild(insideZone);
let mouseX = 0;
let mouseY = 0;

function toPixels(value) {
    return String(value) + 'px';
}

function getEventX(event) {
    if (typeof event.clientX === 'number') return event.clientX;
    if (typeof event.x === 'number') return event.x;
    if (typeof event.pageX === 'number') return event.pageX;
    return mouseX;
}

function getEventY(event) {
    if (typeof event.clientY === 'number') return event.clientY;
    if (typeof event.y === 'number') return event.y;
    if (typeof event.pageY === 'number') return event.pageY;
    return mouseY;
}

function moveCharacter(character, x, y) {
    character.style.left = toPixels(x - characterHalfSize);
    character.style.top = toPixels(y - characterHalfSize);
}

function isLowercaseLetter(key) {
    return key.length === 1 && key >= 'a' && key <= 'z';
}

function onMouseMove(event) {
    mouseX = getEventX(event);
    mouseY = getEventY(event);
    if (!activeCharacter) return;
    const jailEdge = window.innerWidth / 2;
    const insideJail = mouseX > jailEdge;
    if (insideJail) {
        activeCharacter.classList.add('trapped');
        moveCharacter(activeCharacter, mouseX, mouseY);
        return;
    }
    if (activeCharacter.classList.contains('trapped')) {
        activeCharacter.classList.remove('follow');
        activeCharacter.style.left = toPixels(jailEdge);
        activeCharacter = null;
        return;
    }

    moveCharacter(activeCharacter, mouseX, mouseY);
}

function onKeyDown(event) {
    if (event.key === 'Escape') {
        document.querySelectorAll('.character').forEach(function (character) {
            character.remove();
        });
        activeCharacter = null;
        return;
    }
    if (!isLowercaseLetter(event.key)) return;
    if (activeCharacter) {
        activeCharacter.classList.remove('follow');
    }

    const character = document.createElement('div');
    character.className = 'character follow';
    character.textContent = event.key;
    if (mouseX > window.innerWidth / 2) {
        character.classList.add('trapped');
    }
    moveCharacter(character, mouseX, mouseY);
    document.body.appendChild(character);
    activeCharacter = character;
}

window.addEventListener('mousemove', onMouseMove);
window.addEventListener('keydown', onKeyDown);