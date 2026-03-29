"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Use useLayoutEffect for GSAP to avoid flashes of unstyled content
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface ScrollTimelineOptions {
  trigger?: string | HTMLElement | null;
  start?: string | number;
  end?: string | number | (() => string | number);
  scrub?: boolean | number;
  pin?: boolean | string | HTMLElement;
  markers?: boolean;
  once?: boolean;
  onUpdate?: (self: globalThis.ScrollTrigger) => void;
}

export const useScrollTimeline = (
  callback: (tl: gsap.core.Timeline) => void,
  options: ScrollTimelineOptions = {},
  dependencies: any[] = []
) => {
  const containerRef = useRef<any>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: options.trigger || containerRef.current,
          start: options.start || "top bottom",
          end: options.end || "bottom top",
          scrub: options.scrub ?? true,
          pin: options.pin,
          markers: options.markers,
          onUpdate: options.onUpdate,
          once: options.once,
        },
      });

      callback(tl);
    }, containerRef);

    return () => ctx.revert();
  }, [dependencies, options.trigger, options.start, options.end, options.scrub, options.pin]);

  return containerRef;
};
