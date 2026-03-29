"use client";

import { useRef } from "react";
import { useScrollTimeline } from "@/hooks/useScrollTimeline";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";

const experiments = [
  {
    title: "OpenCV Biometrics",
    category: "AI / COMPUTER VISION",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAU-lkQ_-plMK7eGQkIqdRglcXBtotJBrDWwtJ8Mi5-hiUWk-OKzrZPL48kD4-271i1eFGUuTkix5U0RQgNU8eLe9B8YD2jSHsiKy-Gu7feMxRXNvykeLTSEVPluUpLj_SE15uEce3ij8yHyDz41Y3mTFitT0z6u90s6P0t0Q8Qwr1sqyZ6C3VZ_ig_cwLWpYf2gU5ozs7bZn8ZdJLvf3S66r_TgK7L8KkpFe4URejI8L-Qq6v2sh6buIpIa4QwOc5IeNH9FxEhdkw",
    color: "primary"
  },
  {
    title: "L2 Gas Relay",
    category: "WEB3 / BLOCKCHAIN",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBK67Jp41GMFpLuZyn_74bnI5W-ukqL0_lqWNPbldWKst9ckAcso2ScYylNk70GUGcm5ZgRSwpcFbN19IBiwUmvFhkXEsoXrqS4tE4HPUFXDj4yp-CBCf5XlhG1bhLuKK_JyUT3cMyye6CZW_ZWr14ZmIq6-jlMAk92Z9KEbN7lig512__tWiySoQI8eyPxVpKe3Mle1qWHkl0kgsVVP90gCUOohOjVX2LMIrxU6jdAqkBN7uOFn8R-BprQwtbwxsg9CkTrNaVOcE",
    color: "secondary"
  },
  {
    title: "Neural Network Nodes",
    category: "FRONTEND / INTERACTIVE",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKeXtA6tPiOoRb7Z5QbrMZIQmY0NNR6wwL1Nd052MXwdeI3Huiof7onu3YPrDHAnSfqUkxPK9cqD-LBeLbnEZMb96GAkuKwwKqRF8251e-yDXkVjSU0b87T5irUkrWHh7Ia3geSM87KSOEIlYZGBDqZRIikErYHcqGQtFyjU8pPyvGWEJNiwcz8eaiIBTv-yfq57oMl_nvDINyJ9vKLVSCQB5CKIK3dyU40mjzkCjcbsJdp4aPApxHN1FsXaJH8KaY6NZmRFtU9Lg",
    color: "tertiary"
  },
  {
    title: "Dynamic Form DOM",
    category: "INTERFACE / ENGINE",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqDMthpumHksP9jLTz990p95AUZ9MNrpP8wcm5uekNsanAksgNZF5hCFISRTp35Nq1LIRDmgBwhobuqcdFS0WCFkhjRY-gADvKPIh8rRwEWGCisafgNuWRtd0jGFwWbZgF2z6rfnFgrtt02hBNcp-QYoTEImF8nZFyKKBVkHYw76H0PPYQexEtBxhJDWPravnysOsgHkHYD2o64FMMunNQoXc9TwDKjU4dMZBEB4jHX_hQoyQUvd0oUT8D-w6-FCbA5Vp0F3InvjA",
    color: "primary"
  }
];

export default function HorizontalExperiments() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const containerRef = useScrollTimeline(
    (tl) => {
      tl.to(scrollRef.current, {
        x: () => -(scrollRef.current!.scrollWidth - window.innerWidth),
        ease: "none",
      });
    },
    {
      trigger: scrollRef.current,
      start: "top top",
      end: () => `+=${scrollRef.current!.scrollWidth}`,
      pin: true,
      scrub: 1,
    }
  );

  return (
    <div id="projects" ref={containerRef} className="bg-surface-container-lowest overflow-hidden">
      <div
        ref={scrollRef}
        className="flex items-center gap-16 px-16 h-screen w-max"
      >
        <div className="flex flex-col gap-4 max-w-xl shrink-0">
          <span className="font-label text-secondary text-xs uppercase tracking-widest block">Projects</span>
          <h2 className="text-6xl font-headline font-bold text-white uppercase tracking-tighter">
            Digital <br />
            <span className="text-primary italic">Architecture</span>
          </h2>
          <p className="text-on-surface-variant text-lg leading-relaxed mt-4">
            A high-velocity showcase of research fragments and motion prototypes. Scroll horizontally to explore the ecosystem.
          </p>
        </div>

        {experiments.map((exp, i) => (
          <div
            key={i}
            className="w-[500px] h-[600px] shrink-0 group relative rounded-3xl overflow-hidden glass-card border-white/5"
          >
            <img
              src={exp.image}
              alt={exp.title}
              className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

            <div className="absolute bottom-10 left-10 right-10 transform transition-transform duration-500 group-hover:-translate-y-4">
              <span className={`text-${exp.color} font-label text-[10px] uppercase tracking-widest mb-2 block`}>{exp.category}</span>
              <h3 className="text-3xl font-headline font-bold text-white uppercase mb-6">{exp.title}</h3>

              <div className="flex gap-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                 <button className={`bg-${exp.color}/10 border border-${exp.color}/30 text-${exp.color} px-4 py-2 rounded-lg font-label text-[10px] uppercase tracking-widest font-bold hover:bg-${exp.color}/20 transition-all flex items-center gap-2`}>
                   <FiGithub /> Source
                 </button>
                 <button className={`bg-${exp.color}-container text-${exp.color}-foreground px-4 py-2 rounded-lg font-label text-[10px] uppercase tracking-widest font-bold hover:scale-105 transition-all flex items-center gap-2`}>
                   <FiExternalLink /> Live Demo
                 </button>
              </div>
            </div>
          </div>
        ))}

        <div className="w-[300px] h-[600px] shrink-0 flex items-center justify-center">
             <button className="group flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full border-2 border-primary border-dashed flex items-center justify-center animate-[spin_10s_linear_infinite] group-hover:scale-110 transition-transform">
                   <span className="material-symbols-outlined text-primary text-3xl -rotate-45">arrow_forward</span>
                </div>
                <span className="font-label text-primary text-xs uppercase tracking-widest group-hover:tracking-[0.2em] transition-all">Explore All</span>
             </button>
        </div>
      </div>
    </div>
  );
}
