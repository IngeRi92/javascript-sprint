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

function getMousePosition(mouseEvent) {
    const x = typeof mouseEvent.clientX === 'number' ? mouseEvent.clientX : mouseEvent.x;
    const y = typeof mouseEvent.clientY === 'number' ? mouseEvent.clientY : mouseEvent.y;
    return { x, y };
}

function toPixels(value) {
    return String(value) + 'px';
}

function moveCharacter(character, x, y) {
    character.style.left = toPixels(x - characterHalfSize);
    character.style.top = toPixels(y - characterHalfSize);
}

document.addEventListener('mousemove', function (mouseEvent) {
    const position = getMousePosition(mouseEvent);
    mousePositionX = position.x;
    mousePositionY = position.y;
    if (!activeCharacter) {
        return;
    }
    const jailBoundaryX = window.innerWidth / 2;
    const isInsideJail = mousePositionX >= jailBoundaryX;
    if (isInsideJail) {
        activeCharacter.classList.add('trapped');
        moveCharacter(activeCharacter, mousePositionX, mousePositionY);
        return;
    }
    if (activeCharacter.classList.contains('trapped')) {
        activeCharacter.classList.remove('follow');
        moveCharacter(activeCharacter, jailBoundaryX, mousePositionY);
        activeCharacter = null;
        return;
    }
    moveCharacter(activeCharacter, mousePositionX, mousePositionY);
});

document.addEventListener('keydown', function (keyboardEvent) {
    if (keyboardEvent.key === 'Escape') {
        document.querySelectorAll('.character').forEach(function (characterElement) {
            characterElement.remove();
        });
        activeCharacter = null;
        return;
    }
    const isLowercaseLetter =
        keyboardEvent.key.length === 1 &&
        keyboardEvent.key >= 'a' &&
        keyboardEvent.key <= 'z';
    if (!isLowercaseLetter) {
        return;
    }
    if (activeCharacter) {
        activeCharacter.classList.remove('follow');
    }
    const characterElement = document.createElement('div');
    characterElement.className = 'character follow';
    characterElement.textContent = keyboardEvent.key;
    if (mousePositionX >= window.innerWidth / 2) {
        characterElement.classList.add('trapped');
        moveCharacter(characterElement, mousePositionX, mousePositionY);
    } else {
        moveCharacter(characterElement, mousePositionX, mousePositionY);
    }
    document.body.appendChild(characterElement);
    activeCharacter = characterElement;
});