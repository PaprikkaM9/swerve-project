const heroFilm = document.querySelector(".swerve-hero__film");
const heroToggle = document.querySelector(".swerve-hero__toggle");
const reduceHeroMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateHeroToggle() {
  const playing = !heroFilm.paused;
  heroToggle.dataset.playing = String(playing);
  heroToggle.querySelector(".swerve-hero__label").textContent =
    playing ? "Pause background" : "Play background";
}

function playHero() {
  if (!heroFilm.hasAttribute("src")) {
    heroFilm.src = heroFilm.dataset.src;
  }
  heroFilm.muted = true;
  heroFilm.play().catch(updateHeroToggle);
}

heroToggle.addEventListener("click", () => {
  if (heroFilm.paused) {
    playHero();
  } else {
    heroFilm.pause();
  }
});

for (const event of ["play", "pause", "error"]) {
  heroFilm.addEventListener(event, updateHeroToggle);
}

reduceHeroMotion.addEventListener("change", (event) => {
  if (event.matches) heroFilm.pause();
});

heroToggle.hidden = false;
if (!reduceHeroMotion.matches) playHero();

// Native 24 fps rollout. The same action applies to all four views.
const heroActionStarts = [
  [0, "w"],
  [77, "left"],
  [157, "right"],
  [285, "w"],
  [333, "up"],
  [397, "down"],
];
const heroKeys = new Map(
  [...document.querySelectorAll(".swerve-hero__keyset [data-key]")].map(key => [key.dataset.key, key])
);
let pressedHeroKey = heroKeys.get("w");

function showHeroKey(time) {
  const frame = Math.floor(time * 24 + 0.000001);
  let keyName = "w";
  for (const [start, name] of heroActionStarts) {
    if (frame < start) break;
    keyName = name;
  }

  const key = heroKeys.get(keyName);
  if (key === pressedHeroKey) return;
  pressedHeroKey.removeAttribute("data-active");
  key.setAttribute("data-active", "");
  pressedHeroKey = key;
}

if ("requestVideoFrameCallback" in heroFilm) {
  const onHeroFrame = (_now, frame) => {
    showHeroKey(frame.mediaTime);
    heroFilm.requestVideoFrameCallback(onHeroFrame);
  };
  heroFilm.requestVideoFrameCallback(onHeroFrame);
} else {
  heroFilm.addEventListener("timeupdate", () => showHeroKey(heroFilm.currentTime));
}
heroFilm.addEventListener("seeked", () => showHeroKey(heroFilm.currentTime));
