(() => {
  const outside = document.createElement("div");
  outside.className = "zone outside";

  const inside = document.createElement("div");
  inside.className = "zone inside";

  document.body.append(outside, inside);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let activeCharacter = null;

  const isLowercaseLetter = (key) => /^[a-z]$/.test(key);

  const isInRect = (x, y, rect) =>
    x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;

  const placeCharacter = (character, x, y) => {
    character.style.left = `${x}px`;
    character.style.top = `${y}px`;
  };

  const clampCharacterToJail = (character, x, y) => {
    const jailRect = inside.getBoundingClientRect();
    const halfWidth = (character.offsetWidth || 30) / 2;
    const halfHeight = (character.offsetHeight || 30) / 2;

    return {
      x: Math.min(Math.max(x, jailRect.left + halfWidth), jailRect.right - halfWidth),
      y: Math.min(Math.max(y, jailRect.top + halfHeight), jailRect.bottom - halfHeight),
    };
  };

  const detachCharacter = (character, x, y) => {
    character.classList.remove("follow");
    placeCharacter(character, x, y);
  };

  const releaseIfTrapped = () => {
    if (!activeCharacter) return;
    if (!activeCharacter.classList.contains("trapped")) return;

    const edgePoint = clampCharacterToJail(activeCharacter, mouseX, mouseY);
    detachCharacter(activeCharacter, edgePoint.x, edgePoint.y);
    activeCharacter = null;
  };

  const onMove = (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;

    if (!activeCharacter) return;

    const jailRect = inside.getBoundingClientRect();
    const pointerInsideJail = isInRect(mouseX, mouseY, jailRect);
    const isTrapped = activeCharacter.classList.contains("trapped");

    if (isTrapped && !pointerInsideJail) {
      releaseIfTrapped();
      return;
    }

    if (!isTrapped && pointerInsideJail) {
      activeCharacter.classList.add("trapped");
    }

    if (activeCharacter.classList.contains("trapped")) {
      const clamped = clampCharacterToJail(activeCharacter, mouseX, mouseY);
      placeCharacter(activeCharacter, clamped.x, clamped.y);
    } else {
      placeCharacter(activeCharacter, mouseX, mouseY);
    }
  };

  document.addEventListener("mousemove", onMove);
  document.addEventListener("pointermove", onMove);
  inside.addEventListener("mouseleave", releaseIfTrapped);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.querySelectorAll(".character").forEach((character) => character.remove());
      activeCharacter = null;
      return;
    }

    if (!isLowercaseLetter(event.key)) return;

    if (activeCharacter) {
      if (activeCharacter.classList.contains("trapped")) {
        releaseIfTrapped();
      } else {
        detachCharacter(activeCharacter, mouseX, mouseY);
        activeCharacter = null;
      }
    }

    const character = document.createElement("div");
    character.className = "character follow";
    character.textContent = event.key;
    document.body.appendChild(character);

    const jailRect = inside.getBoundingClientRect();
    if (isInRect(mouseX, mouseY, jailRect)) {
      character.classList.add("trapped");
      const clamped = clampCharacterToJail(character, mouseX, mouseY);
      placeCharacter(character, clamped.x, clamped.y);
    } else {
      placeCharacter(character, mouseX, mouseY);
    }

    activeCharacter = character;
  });
})();