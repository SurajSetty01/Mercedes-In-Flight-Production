"use client";

import { Lenis } from "lenis/react";

/** Stable reference so Lenis is not torn down/recreated on parent re-renders. */
const lenisOptions = {
  lerp: 0.085,
  smoothWheel: true,
  autoRaf: true,
} as const;

export function LenisRoot({ children }: { children: React.ReactNode }) {
  return (
    <Lenis root options={lenisOptions}>
      {children}
    </Lenis>
  );
}
