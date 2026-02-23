(() => {
  const outside = document.createElement("div");
  outside.className = "zone outside";

  const inside = document.createElement("div");
  inside.className = "zone inside";

  document.body.append(outside, inside);

  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let activeCharacter = null;

  const isLowercaseLetter = (key) => /^[a-z]$/.test(key);

  const isPointInRect = (x, y, rect) =>
    x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;

  const placeCharacter = (el, x, y) => {
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
  };

  const detachCharacter = (el, x, y) => {
    if (!el) return;
    el.classList.remove("follow");
    placeCharacter(el, x, y);
  };

  const clampToRect = (x, y, rect) => ({
    x: Math.min(Math.max(x, rect.left), rect.right),
    y: Math.min(Math.max(y, rect.top), rect.bottom),
  });

  const clampCharacterCenterToRect = (el, x, y, rect) => {
    const halfWidth = el.offsetWidth / 2;
    const halfHeight = el.offsetHeight / 2;

    return {
      x: Math.min(Math.max(x, rect.left + halfWidth), rect.right - halfWidth),
      y: Math.min(Math.max(y, rect.top + halfHeight), rect.bottom - halfHeight),
    };
  };

  const releaseTrappedActiveCharacter = (x, y) => {
    if (!activeCharacter) return;
    if (!activeCharacter.classList.contains("trapped")) return;

    const jailRect = inside.getBoundingClientRect();
    const edgePoint = clampCharacterCenterToRect(activeCharacter, x, y, jailRect);
    detachCharacter(activeCharacter, edgePoint.x, edgePoint.y);
    activeCharacter = null;
  };

  const handlePointerMove = (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;

    if (!activeCharacter) return;

    const jailRect = inside.getBoundingClientRect();
    const inJail = isPointInRect(pointerX, pointerY, jailRect);
    const isTrapped = activeCharacter.classList.contains("trapped");

    if (inJail) {
      if (!isTrapped) {
        activeCharacter.classList.add("trapped");
      }

      if (activeCharacter.classList.contains("trapped")) {
        const clampedPoint = clampCharacterCenterToRect(
          activeCharacter,
          pointerX,
          pointerY,
          jailRect
        );
        placeCharacter(activeCharacter, clampedPoint.x, clampedPoint.y);
      } else {
        placeCharacter(activeCharacter, pointerX, pointerY);
      }
      return;
    }

    if (isTrapped) {
      releaseTrappedActiveCharacter(pointerX, pointerY);
    } else {
      placeCharacter(activeCharacter, pointerX, pointerY);
    }
  };

  document.addEventListener("mousemove", handlePointerMove);
  document.addEventListener("pointermove", handlePointerMove);
  window.addEventListener("mousemove", handlePointerMove);
  window.addEventListener("pointermove", handlePointerMove);

  const handleJailExit = (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    releaseTrappedActiveCharacter(pointerX, pointerY);
  };

  inside.addEventListener("mouseleave", handleJailExit);
  inside.addEventListener("mouseout", handleJailExit);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.querySelectorAll(".character").forEach((el) => el.remove());
      activeCharacter = null;
      return;
    }
    if (!isLowercaseLetter(event.key)) return;
    if (activeCharacter) {
      if (activeCharacter.classList.contains("trapped")) {
        releaseTrappedActiveCharacter(pointerX, pointerY);
      } else {
        detachCharacter(activeCharacter, pointerX, pointerY);
        activeCharacter = null;
      }
    }
    const character = document.createElement("div");
    character.className = "character follow";
    character.textContent = event.key;
    placeCharacter(character, pointerX, pointerY);
    const jailRect = inside.getBoundingClientRect();
    if (isPointInRect(pointerX, pointerY, jailRect)) {
      character.classList.add("trapped");
    }
    document.body.appendChild(character);
    activeCharacter = character;
  });
})();