"use client";

import { useRef } from "react";
import { useScrollTimeline } from "@/hooks/useScrollTimeline";
import { gsap } from "gsap";

export default function StickyProcess() {
  const containerRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);

  useScrollTimeline(
    (tl) => {
      // Step 1: Reveal first card and background glow
      tl.to(card1Ref.current, { opacity: 1, y: 0, scale: 1, duration: 1 }, 0.5);

      // Step 2: Fade out first card, reveal second
      tl.to(card1Ref.current, { opacity: 0.2, scale: 0.9, duration: 1 }, 1.5);
      tl.to(card2Ref.current, { opacity: 1, y: 0, scale: 1, duration: 1 }, 2);

      // Step 3: Fade out second card, reveal third
      tl.to(card2Ref.current, { opacity: 0.2, scale: 0.9, duration: 1 }, 3);
      tl.to(card3Ref.current, { opacity: 1, y: 0, scale: 1, duration: 1 }, 3.5);
    },
    {
      trigger: containerRef.current,
      start: "top top",
      end: "+=300%", // Scroll distance
      pin: true,
      scrub: 1,
    }
  );

  return (
    <section ref={containerRef} className="h-screen bg-surface-container-low overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 h-full flex items-center justify-center relative">
        <div className="max-w-4xl w-full">
          <header className="mb-20 text-center">
             <span className="font-label text-primary text-xs uppercase tracking-widest mb-4 block">The Methodology</span>
             <h2 className="text-5xl md:text-7xl font-headline font-bold text-white uppercase tracking-tighter">
               Architectural <span className="text-secondary italic">Flow</span>
             </h2>
          </header>

          <div className="relative h-[400px]">
            {/* Step 1: Concept */}
            <div
              ref={card1Ref}
              className="absolute inset-0 opacity-0 translate-y-10 scale-95 glass-card p-12 rounded-3xl flex flex-col md:flex-row items-center gap-12"
            >
              <div className="w-32 h-32 rounded-2xl bg-primary/20 flex items-center justify-center shrink-0">
                <span className="text-primary text-6xl font-headline font-black">01</span>
              </div>
              <div>
                <h3 className="text-3xl font-headline font-bold text-white mb-4">Discovery & Concept</h3>
                <p className="text-on-surface-variant text-lg leading-relaxed">
                  Deep mapping of architectural requirements and user narratives. Tracing the algorithmic journey from foundational logic to aesthetic vision.
                </p>
              </div>
            </div>

            {/* Step 2: Architecture */}
            <div
              ref={card2Ref}
              className="absolute inset-0 opacity-0 translate-y-10 scale-95 glass-card p-12 rounded-3xl flex flex-col md:flex-row items-center gap-12"
            >
              <div className="w-32 h-32 rounded-2xl bg-secondary/20 flex items-center justify-center shrink-0">
                <span className="text-secondary text-6xl font-headline font-black">02</span>
              </div>
              <div>
                <h3 className="text-3xl font-headline font-bold text-white mb-4">Neural Engineering</h3>
                <p className="text-on-surface-variant text-lg leading-relaxed">
                  Orchestrating scalable microservices and high-fidelity front-end systems. Building the digital nervous system that connects logic to reality.
                </p>
              </div>
            </div>

            {/* Step 3: Deployment */}
            <div
              ref={card3Ref}
              className="absolute inset-0 opacity-0 translate-y-10 scale-95 glass-card p-12 rounded-3xl flex flex-col md:flex-row items-center gap-12"
            >
              <div className="w-32 h-32 rounded-2xl bg-tertiary/20 flex items-center justify-center shrink-0">
                <span className="text-tertiary text-6xl font-headline font-black">03</span>
              </div>
              <div>
                <h3 className="text-3xl font-headline font-bold text-white mb-4">Void Deployment</h3>
                <p className="text-on-surface-variant text-lg leading-relaxed">
                  Finalization of interactive layers and deployment to the decentralized edge. Carving fragments of reality from the digital void.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
