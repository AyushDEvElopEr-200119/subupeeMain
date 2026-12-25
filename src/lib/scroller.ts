import type Lenis from "lenis";

/** The running smooth scroller, if any. Motion sets it; the page scrollbar drives it. */
export const scroller: { lenis: Lenis | null } = { lenis: null };

export function scrollPage(top: number, smooth: boolean) {
  if (scroller.lenis) scroller.lenis.scrollTo(top, smooth ? { force: true } : { immediate: true, force: true });
  else window.scrollTo({ top, behavior: "instant" });
}
