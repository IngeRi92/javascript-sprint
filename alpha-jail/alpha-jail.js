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

  const releaseTrappedActiveCharacter = (x, y) => {
    if (!activeCharacter) return;
    if (!activeCharacter.classList.contains("trapped")) return;

    const jailRect = inside.getBoundingClientRect();
    const edgePoint = clampToRect(x, y, jailRect);
    detachCharacter(activeCharacter, edgePoint.x, edgePoint.y);
    activeCharacter = null;
  };

  document.addEventListener("mousemove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;

    if (!activeCharacter) return;

    const jailRect = inside.getBoundingClientRect();
    const inJail = isPointInRect(pointerX, pointerY, jailRect);
    const isTrapped = activeCharacter.classList.contains("trapped");

    if (inJail) {
      placeCharacter(activeCharacter, pointerX, pointerY);

      if (!isTrapped) {
        activeCharacter.classList.add("trapped");
      }
      return;
    }

    if (isTrapped) {
      releaseTrappedActiveCharacter(pointerX, pointerY);
    } else {
      placeCharacter(activeCharacter, pointerX, pointerY);
    }
  });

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