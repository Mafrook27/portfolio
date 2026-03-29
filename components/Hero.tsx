"use client";

import { useRef } from "react";
import { useScrollTimeline } from "@/hooks/useScrollTimeline";
import HeroScene from "./HeroScene";

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  const containerRef = useScrollTimeline(
    (tl) => {
      // Background Layer (Slowest)
      tl.to(bgRef.current, {
        yPercent: 30,
        ease: "none",
      }, 0);

      // Scene Layer (Three.js)
      tl.to(sceneRef.current, {
        scale: 1.2,
        rotation: 5,
        yPercent: 10,
        ease: "none",
      }, 0);

      // Midground Layer
      tl.to(midRef.current, {
        yPercent: 15,
        scale: 1.1,
        ease: "none",
      }, 0);

      // Content Layer
      tl.to(contentRef.current, {
        yPercent: -10,
        ease: "none",
      }, 0);

      // Foreground Layer (Fastest)
      tl.to(fgRef.current, {
        yPercent: -30,
        rotation: 8,
        ease: "none",
      }, 0);
    },
    {
      start: "top top",
      end: "bottom top",
      scrub: true,
    }
  );

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-screen flex flex-col items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Layer (Slowest) */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 pointer-events-none opacity-20 blur-[100px]"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full" />
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-secondary/10 rounded-full" />
      </div>

      {/* Three.js Canvas Scene */}
      <div ref={sceneRef} className="absolute inset-0 z-10">
        <HeroScene />
      </div>

      {/* Midground Layer */}
      <div
        ref={midRef}
        className="absolute inset-0 z-10 pointer-events-none opacity-30"
      >
        <div className="absolute top-[15%] left-[10%] w-32 h-32 border border-white/5 rotate-12 backdrop-blur-[2px]" />
        <div className="absolute bottom-[20%] right-[5%] w-48 h-48 border border-white/5 -rotate-45 backdrop-blur-[1px]" />
      </div>

      {/* Content Layer */}
      <div ref={contentRef} className="relative z-20 text-center px-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-highest border border-outline-variant/30 mb-6">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
            UPLINK ACTIVE: PORTFOLIO 2024
          </span>
        </div>
        <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-headline font-bold tracking-tighter text-foreground dark:text-white uppercase leading-none">
          M <span className="text-primary italic">AFROOK</span>
        </h1>
        <p className="max-w-2xl text-on-surface-variant text-lg md:text-xl font-body leading-relaxed mt-8 mx-auto">
          <span className="text-white font-black">Software Developer</span> & Digital Architect.
          Specializing in high-performance front-end systems, interactive 3D experiences,
          and scalable backend orchestration.
        </p>
        <div className="mt-12 animate-bounce">
          <span className="text-primary text-4xl">↓</span>
        </div>
      </div>

      {/* Foreground Layer (Fastest) */}
      <div
        ref={fgRef}
        className="absolute bottom-20 right-20 z-30 pointer-events-none hidden lg:block"
      >
        <div className="w-64 h-64 glass-card rounded-2xl border border-primary/20 flex items-center justify-center">
            <span className="text-primary font-mono text-xl tracking-[0.5em] rotate-90 uppercase">Developer</span>
        </div>
      </div>
    </section>
  );
}
