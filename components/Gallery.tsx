"use client";

import { useRef } from "react";
import { useScrollTimeline } from "@/hooks/useScrollTimeline";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

interface ProjectCardProps {
  title: string;
  category: string;
  version: string;
  description: string;
  tags: string[];
  image: string;
  isLarge?: boolean;
}

const ProjectCard = ({
  title,
  category,
  version,
  description,
  tags,
  image,
  isLarge = false,
}: ProjectCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useScrollTimeline(
    (tl) => {
      tl.from(cardRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    },
    {
      trigger: cardRef.current,
      start: "top bottom-=100",
      once: true,
      scrub: false,
    }
  );

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ scale: 1.01, rotateX: 2, rotateY: 1 }}
      className={`relative group overflow-hidden rounded-2xl glass-card p-8 flex flex-col justify-between transition-all duration-500 hover:border-primary/20 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] ${
        isLarge ? "md:col-span-2 md:row-span-2" : "md:col-span-1 md:row-span-1"
      }`}
    >
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-8">
          <div>
            <span className="text-secondary font-label text-[10px] uppercase tracking-widest font-bold">
              {category}
            </span>
            <h2
              className={`font-headline font-bold text-foreground dark:text-white mt-2 ${
                isLarge ? "text-4xl" : "text-2xl"
              }`}
            >
              {title}
            </h2>
          </div>
          <div className="px-3 py-1 bg-surface-container-highest rounded-full border border-outline-variant/30 text-[10px] text-primary uppercase font-label font-bold">
            {version}
          </div>
        </div>
        <p className="text-on-surface-variant text-sm mt-4 max-w-sm leading-relaxed">
          {description}
        </p>
        <div className="flex gap-2 font-mono mt-6 flex-wrap">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-surface-container-highest/60 rounded text-[10px] text-on-surface dark:text-white uppercase tracking-tighter"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 z-0 pointer-events-none opacity-10 group-hover:opacity-30 transition-opacity duration-700">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
      </div>

      <div className="relative z-10 flex gap-4 mt-12">
        <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-label text-[10px] uppercase tracking-widest font-bold hover:scale-105 transition-transform flex items-center gap-2">
          <FaGithub className="w-4 h-4" />
          GitHub
        </button>
        <button className="bg-surface-bright/40 backdrop-blur-md border border-primary/30 text-primary px-6 py-2 rounded-lg font-label text-[10px] uppercase tracking-widest font-bold hover:bg-primary/10 transition-colors flex items-center gap-2">
          <FaExternalLinkAlt className="w-3 h-3" />
          Live Demo
        </button>
      </div>
    </motion.div>
  );
};

export default function Gallery() {
  const projects = [
    {
      title: "Banking System",
      category: "FinTech Architecture",
      version: "v4.0.2 Stable",
      description:
        "High-security ledger with biometric handshake protocols. Built using OpenCV for facial recognition and Python for the core transactional engine.",
      tags: ["OpenCV", "Python", "FastAPI"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAU-lkQ_-plMK7eGQkIqdRglcXBtotJBrDWwtJ8Mi5-hiUWk-OKzrZPL48kD4-271i1eFGUuTkix5U0RQgNU8eLe9B8YD2jSHsiKy-Gu7feMxRXNvykeLTSEVPluUpLj_SE15uEce3ij8yHyDz41Y3mTFitT0z6u90s6P0t0Q8Qwr1sqyZ6C3VZ_ig_cwLWpYf2gU5ozs7bZn8ZdJLvf3S66r_TgK7L8KkpFe4URejI8L-Qq6v2sh6buIpIa4QwOc5IeNH9FxEhdkw",
      isLarge: true,
    },
    {
      title: "Form Designer",
      category: "Interface Engine",
      version: "v1.2.0",
      description: "A live DOM manipulation tool with dynamic CSS generation.",
      tags: ["React", "DOM API"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBK67Jp41GMFpLuZyn_74bnI5W-ukqL0_lqWNPbldWKst9ckAcso2ScYylNk70GUGcm5ZgRSwpcFbN19IBiwUmvFhkXEsoXrqS4tE4HPUFXDj4yp-CBCf5XlhG1bhLuKK_JyUT3cMyye6CZW_ZWr14ZmIq6-jlMAk92Z9KEbN7lig512__tWiySoQI8eyPxVpKe3Mle1qWHkl0kgsVVP90gCUOohOjVX2LMIrxU6jdAqkBN7uOFn8R-BprQwtbwxsg9CkTrNaVOcE",
      isLarge: false,
    },
    {
      title: "GSAP Gallery",
      category: "Motion Study",
      version: "Exp v0.8",
      description: "Physics-based motion study for high-end web experiences.",
      tags: ["GSAP", "Physics"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDKeXtA6tPiOoRb7Z5QbrMZIQmY0NNR6wwL1Nd052MXwdeI3Huiof7onu3YPrDHAnSfqUkxPK9cqD-LBeLbnEZMb96GAkuKwwKqRF8251e-yDXkVjSU0b87T5irUkrWHh7Ia3geSM87KSOEIlYZGBDqZRIikErYHcqGQtFyjU8pPyvGWEJNiwcz8eaiIBTv-yfq57oMl_nvDINyJ9vKLVSCQB5CKIK3dyU40mjzkCjcbsJdp4aPApxHN1FsXaJH8KaY6NZmRFtU9Lg",
      isLarge: false,
    },
    {
      title: "Smart Contract Relay",
      category: "Web3 Node",
      version: "Beta 0.5",
      description: "Automated gas optimization for L2 networks. Decentralized relay architecture.",
      tags: ["Solidity", "L2", "Web3"],
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqDMthpumHksP9jLTz990p95AUZ9MNrpP8wcm5uekNsanAksgNZF5hCFISRTp35Nq1LIRDmgBwhobuqcdFS0WCFkhjRY-gADvKPIh8rRwEWGCisafgNuWRtd0jGFwWbZgF2z6rfnFgrtt02hBNcp-QYoTEImF8nZFyKKBVkHYw76H0PPYQexEtBxhJDWPravnysOsgHkHYD2o64FMMunNQoXc9TwDKjU4dMZBEB4jHX_hQoyQUvd0oUT8D-w6-FCbA5Vp0F3InvjA",
      isLarge: true,
    },
  ];

  return (
    <section id="gallery" className="py-20 px-6 lg:px-12 max-w-[1600px] mx-auto min-h-screen">
      <header className="mb-20 space-y-4">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-secondary font-label text-sm uppercase tracking-[0.3em] font-bold">
            Project Dossier 2024
          </span>
        </div>
        <h2 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-foreground dark:text-white uppercase leading-tight">
          Digital Architectures
        </h2>
        <p className="max-w-2xl text-on-surface-variant text-lg leading-relaxed mt-6">
          A curated selection of experiments in spatial UI, backend orchestration, and creative engineering.
          Each block represents a fragment of the Void carved into reality.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-[400px]">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
        {/* Status Module */}
        <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-2xl bg-primary/5 backdrop-blur-sm border border-primary/10 p-6 flex flex-col items-center justify-center text-center">
            <div className="relative">
              <div className="w-16 h-16 rounded-full border-2 border-primary border-dashed animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-0 flex items-center justify-center text-primary text-3xl">
                <span className="font-mono">{">_"}</span>
              </div>
            </div>
            <p className="mt-4 font-mono text-[10px] text-primary uppercase tracking-[0.2em] font-bold">Status: Deploying v5.0</p>
        </div>
      </div>
    </section>
  );
}
