const hero = document.querySelector(".hero");
const portrait = document.querySelector(".portrait-frame");
const frames = document.querySelector(".portrait-frames");
const pointerEnabled = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

if (hero && portrait && frames) {
  const offsets = { left: -4.425, center: -211.5, right: -315.04, down: -418.58 };
  let activePose = "center";

  function pose(name) {
    if (name === activePose) return;
    activePose = name;
    portrait.style.setProperty("--gaze-x", offsets[name] + "%");
  }

  function reset() {
    portrait.classList.toggle("has-gaze", pointerEnabled.matches && frames.complete && frames.naturalWidth > 0);
    pose("center");
  }

  function onPointerMove(event) {
    if (!portrait.classList.contains("has-gaze") || event.pointerType === "touch") return;
    const bounds = portrait.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    if (y > 0.83 && x > 0.12 && x < 0.88) pose("down");
    else if (x < 0.28) pose("left");
    else if (x > 0.72) pose("right");
    else pose("center");
  }

  hero.addEventListener("pointermove", onPointerMove, { passive: true });
  hero.addEventListener("pointerleave", () => pose("center"));
  pointerEnabled.addEventListener("change", reset);
  frames.addEventListener("load", reset);
  reset();
}
