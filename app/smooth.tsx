"use client";
import { useEffect } from "react";
import type Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const media = matchMedia(
      "(pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    let instance: Lenis | undefined;
    let active = true;
    async function sync() {
      if (!media.matches) {
        instance?.destroy();
        instance = undefined;
        return;
      }
      const { default: Scroll } = await import("lenis");
      if (active && media.matches && !instance)
        instance = new Scroll({
          autoRaf: true,
          lerp: 0.11,
          allowNestedScroll: true,
          prevent: (node) => node.matches("dialog, nav.open, #package-menu"),
        });
    }
    sync();
    media.addEventListener("change", sync);
    return () => {
      active = false;
      media.removeEventListener("change", sync);
      instance?.destroy();
    };
  }, []);
  return null;
}
