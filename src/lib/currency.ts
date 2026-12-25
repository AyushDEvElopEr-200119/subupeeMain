"use client";

import { useSyncExternalStore } from "react";
import type { Currency } from "@/data/siteData";

/** The currency chosen in the pricing section, shared with the onboarding estimate. */
let current: Currency = "USD";
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };

export function setCurrency(code: Currency) { current = code; listeners.forEach((fn) => fn()); }
export const useCurrency = () => useSyncExternalStore(subscribe, () => current, () => "USD" as Currency);
