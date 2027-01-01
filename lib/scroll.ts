import type Lenis from "lenis";

let engine: Lenis | undefined;
export function setScrollEngine(instance?: Lenis) {
  engine = instance;
}

// Discrete actions must supersede an unfinished wheel or anchor animation.
export function moveTo(top: number) {
  if (engine) {
    engine.scrollTo(top, {
      duration: 0.72,
      lerp: 0,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    });
  } else {
    window.scrollTo({ top, behavior: "instant" });
  }
}
