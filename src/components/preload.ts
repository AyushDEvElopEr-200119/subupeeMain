/** Seconds from page load until the preloader has fully lifted. Keep in step with the timings in preloader.css. */
export const PRELOAD_S = 2.23;

/**
 * Seconds the preloader has been playing, read from its own CSS animation clock, which starts
 * at first paint rather than at navigation. Once it has finished (or never ran), returns PRELOAD_S.
 */
export function preloadElapsed() {
  const anim = typeof document === "undefined" ? undefined : document.querySelector(".pl-main")?.getAnimations()[0];
  const t = anim?.currentTime;
  return typeof t === "number" ? Math.min(PRELOAD_S, t / 1000) : PRELOAD_S;
}
