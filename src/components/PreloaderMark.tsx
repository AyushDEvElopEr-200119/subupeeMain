"use client";

import { useEffect, useState } from "react";
import DotField from "./DotField";
import { PRELOAD_S, preloadElapsed } from "./preload";

/** Gust times on the preloader clock (seconds): the S assembles, then three gusts stream through it. */
const GUSTS = [2.0, 2.95, 3.85];
const ASSEMBLE_AT = 0.35;

/**
 * The preloader's dotted S: dots swarm in and assemble, gusts drag them into streams that
 * fade and spring back, and the pointer can stir them too. Times are shifted onto the
 * preloader's CSS clock, which starts at first paint, so a slow hydration only shortens
 * the show. Unmounts once the preloader has lifted so it stops drawing.
 */
export default function PreloaderMark() {
  const [plan, setPlan] = useState<{ delay: number; gusts: number[] } | null>(null);

  useEffect(() => {
    const now = preloadElapsed();
    if (now >= PRELOAD_S - 0.6) return; // already over: nothing to show
    setPlan({ delay: Math.max(0, ASSEMBLE_AT - now), gusts: GUSTS.map((g) => g - Math.max(now, ASSEMBLE_AT)).filter((g) => g > 0) });
    const id = setTimeout(() => setPlan(null), (PRELOAD_S - now) * 1000 + 100);
    return () => clearTimeout(id);
  }, []);

  if (!plan) return null;
  return <DotField shape="mark" className="pl-dots" mode="fluid" live fit="contain" step={6} radius={1.9} introDelay={plan.delay} gusts={plan.gusts} />;
}
