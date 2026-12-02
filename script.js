const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const stage = document.querySelector("[data-monster-stage]");
if (stage && !reduceMotion) {
  const monsters = [...stage.querySelectorAll(".monster")];
  stage.addEventListener("pointermove", (event) => {
    const rect = stage.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    monsters.forEach((monster, index) => {
      const direction = index % 2 === 0 ? 1 : -1;
      monster.style.setProperty("--monster-x", `${(x * direction * 15).toFixed(2)}px`);
      monster.style.setProperty("--monster-y", `${(y * direction * 12).toFixed(2)}px`);
      monster.style.setProperty("--pupil-x", `${(x * 9).toFixed(2)}px`);
      monster.style.setProperty("--pupil-y", `${(y * 7).toFixed(2)}px`);
    });
  });
  stage.addEventListener("pointerleave", () => {
    monsters.forEach((monster) => {
      monster.style.setProperty("--monster-x", "0px");
      monster.style.setProperty("--monster-y", "0px");
      monster.style.setProperty("--pupil-x", "0px");
      monster.style.setProperty("--pupil-y", "0px");
    });
  });
}

const creatureStorageKey = "kylie-blue-studio-creatures-v2";
const creatureNames = {
  harold: "HAROLD",
  bob: "BOB",
  seth: "SETH",
  bethany: "BETHANY",
  cherry: "CHERRY",
};

const readCreatureCollection = () => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(creatureStorageKey) || "[]");
    return new Set(saved.filter((id) => creatureNames[id]));
  } catch {
    return new Set();
  }
};

const saveCreatureCollection = (collection) => {
  try {
    window.localStorage.setItem(creatureStorageKey, JSON.stringify([...collection]));
  } catch {
    // The collection still works for this visit if browser storage is unavailable.
  }
};

const creatureCollection = readCreatureCollection();
const creatureButtons = [...document.querySelectorAll("[data-creature-id]")];
const creatureMessage = document.querySelector(".monster-message");
const foundCount = document.querySelector("[data-found-count]");
const collectionUnlock = document.querySelector("[data-collection-unlock]");
const collectionReset = document.querySelector("[data-collection-reset]");
const secretCreature = document.querySelector("[data-creature-id=\"cherry\"]");

const renderCreatureCollection = ({ announceComplete = false } = {}) => {
  const mainCreatureIds = Object.keys(creatureNames).filter((id) => id !== "cherry");
  const mainCreaturesFound = mainCreatureIds.filter((id) => creatureCollection.has(id)).length;
  const secretRevealed = mainCreaturesFound === mainCreatureIds.length || creatureCollection.has("cherry");

  creatureButtons.forEach((monster) => {
    const isFound = creatureCollection.has(monster.dataset.creatureId);
    monster.classList.toggle("is-found", isFound);
    monster.setAttribute("aria-pressed", String(isFound));
  });

  Object.entries(creatureNames).forEach(([id, name]) => {
    const token = document.querySelector(`[data-creature-token="${id}"]`);
    if (!token) return;
    const isFound = creatureCollection.has(id);
    token.classList.toggle("is-found", isFound);
    token.classList.toggle("is-revealed", id === "cherry" && secretRevealed);
    token.querySelector("strong").textContent = isFound ? name : id === "cherry" && !secretRevealed ? "LOCKED" : "???";
  });

  if (foundCount) foundCount.textContent = String(creatureCollection.size);
  if (collectionReset) collectionReset.hidden = creatureCollection.size === 0;
  if (secretCreature) {
    secretCreature.setAttribute("aria-hidden", String(!secretRevealed));
    secretCreature.tabIndex = secretRevealed ? 0 : -1;
  }

  const isComplete = creatureCollection.size === creatureButtons.length && creatureButtons.length > 0;
  stage?.classList.toggle("collection-complete", isComplete);
  stage?.classList.toggle("secret-revealed", secretRevealed);
  document.querySelector(".creature-collection")?.classList.toggle("is-complete", isComplete);
  document.querySelector(".creature-collection")?.classList.toggle("secret-revealed", secretRevealed);

  if (collectionUnlock) {
    if (isComplete) {
      collectionUnlock.textContent = "STUDIO CREW COMPLETE · STRANGE IDEAS WELCOME";
    } else if (secretRevealed) {
      collectionUnlock.textContent = "SECRET UNLOCKED · CHERRY IS HIDING IN PLAIN SIGHT";
    } else {
      const stillHiding = mainCreatureIds.length - mainCreaturesFound;
      collectionUnlock.textContent = `${stillHiding} CREATURE${stillHiding === 1 ? "" : "S"} UNTIL THE SECRET APPEARS`;
    }
  }
  if (isComplete && announceComplete && creatureMessage) {
    creatureMessage.textContent = "STUDIO CREW ASSEMBLED.";
  }
};

creatureButtons.forEach((monster) => {
  monster.addEventListener("click", () => {
    creatureButtons.forEach((item) => item.classList.remove("is-awake"));
    // Restart the wake-up animation when a discovered creature is selected again.
    void monster.offsetWidth;
    monster.classList.add("is-awake");

    const wasFound = creatureCollection.has(monster.dataset.creatureId);
    creatureCollection.add(monster.dataset.creatureId);
    saveCreatureCollection(creatureCollection);

    if (creatureMessage) {
      creatureMessage.textContent = monster.dataset.message;
    }
    renderCreatureCollection({ announceComplete: !wasFound });
  });
});

collectionReset?.addEventListener("click", () => {
  creatureCollection.clear();
  saveCreatureCollection(creatureCollection);
  creatureButtons.forEach((monster) => monster.classList.remove("is-awake"));
  if (creatureMessage) creatureMessage.textContent = "THEY ARE WATCHING.";
  renderCreatureCollection();
});

renderCreatureCollection();

const reveals = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  reveals.forEach((item) => item.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  reveals.forEach((item) => observer.observe(item));
}
