import PreloaderMark from "./PreloaderMark";

export { PRELOAD_S, preloadElapsed } from "./preload";

const WORDS = ["Design", "Build", "Connect", "Secure"];
const NAME = "SUBUPEE";

/**
 * First-load intro, about 6 seconds, driven by CSS alone so it runs before hydration:
 * dotted grid and glow fade in, a dotted S swarms together and gusts stream through it,
 * a counter runs 00 → 100 next to a progress line, four service words cycle, the
 * wordmark builds letter by letter, then a black and a blue curtain lift away in turn.
 */
export default function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="pl-curtain pl-blue" />
      <div className="pl-curtain pl-main">
        <div className="pl-grid" />
        <div className="pl-glow" />
        <div className="pl-center">
          <div className="pl-mark">
            {/* Dotted S drawn by CSS, shown until the live dots take over after hydration. */}
            <span className="pl-static" />
            <PreloaderMark />
          </div>
          <div className="pl-stage">
            <div className="pl-words">
              {WORDS.map((w, i) => <span key={w} style={{ "--i": i } as React.CSSProperties}>{w}</span>)}
            </div>
            <div className="pl-name">
              {NAME.split("").map((c, i) => <span key={i} style={{ "--i": i } as React.CSSProperties}>{c}</span>)}
            </div>
          </div>
        </div>
        <div className="pl-foot">
          <span className="pl-brand">Subupee Infotech</span>
          <span className="pl-bar"><span /></span>
          <span className="pl-count" />
        </div>
      </div>
    </div>
  );
}
