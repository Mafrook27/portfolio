"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { FaJava, FaReact, FaPython, FaDatabase, FaCode } from "react-icons/fa";
import { SiTailwindcss, SiJavascript } from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

const TechNode = ({
  icon: Icon,
  title,
  subtitle,
  integrity,
  color,
  className,
  delay = 0
}: {
  icon: any,
  title: string,
  subtitle: string,
  integrity: string,
  color: string,
  className?: string,
  delay?: number
}) => {
  const nodeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(nodeRef.current, {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: nodeRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <motion.div
      ref={nodeRef}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true }}
      style={{ '--node-color': color } as any}
      className={`glass-card p-8 rounded-[2.5rem] border border-white/10 node-glow relative overflow-hidden group hover:border-[var(--node-color)]/40 transition-all duration-500 ${className}`}
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-[var(--node-color)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ color: color }}
      />
      <div className="flex items-center gap-4 mb-4">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-[0_0_25px_rgba(0,0,0,0.2)] border transition-transform group-hover:scale-110"
          style={{ backgroundColor: `${color}33`, borderColor: `${color}4D` }}
        >
          <Icon className="text-3xl" style={{ color }} />
        </div>
        <div>
          <h4 className="font-headline text-2xl font-bold text-white">{title}</h4>
          <span className="font-mono text-[10px] text-primary tracking-widest uppercase">{integrity} Integrity</span>
        </div>
      </div>
      <p className="text-on-surface-variant text-sm font-body mb-4 leading-snug">{subtitle}</p>
      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full"
          style={{ width: integrity, backgroundColor: color }}
        />
      </div>
    </motion.div>
  );
};

export default function Lab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
        // Animate neural lines
        gsap.from(".neural-line", {
            strokeDasharray: 1000,
            strokeDashoffset: 1000,
            opacity: 0,
            duration: 3,
            stagger: 0.3,
            ease: "power2.inOut",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
                scrub: 1,
            }
        });

        // Neural line pulse
        gsap.to(".neural-line", {
            opacity: 0.8,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={containerRef} className="relative min-h-screen cinematic-void flex flex-col items-center justify-center overflow-hidden py-32 px-6">
      {/* Neural Line Canvas (SVG) */}
      <svg ref={svgRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-20" preserveAspectRatio="none">
        <defs>
          <linearGradient id="neuralGrad" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#a1faff" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ff59e3" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <g className="hidden lg:block">
          <path className="neural-line" d="M 20% 50% Q 35% 20% 50% 50%" fill="none" stroke="url(#neuralGrad)" strokeWidth="1" />
          <path className="neural-line" d="M 50% 50% Q 65% 80% 80% 50%" fill="none" stroke="url(#neuralGrad)" strokeWidth="1" />
          <path className="neural-line" d="M 50% 50% L 35% 85%" fill="none" stroke="url(#neuralGrad)" strokeWidth="1" />
          <path className="neural-line" d="M 50% 50% L 65% 15%" fill="none" stroke="url(#neuralGrad)" strokeWidth="1" />
        </g>
      </svg>

      {/* Centered Focal Header */}
      <div className="relative z-20 text-center max-w-4xl mb-24 lg:mb-32">
        <span className="font-label text-secondary text-sm font-bold uppercase tracking-[0.4em] mb-6 block animate-pulse">Core Skills</span>
        <h1 className="font-headline text-5xl md:text-8xl font-black tracking-tighter text-white mb-8 leading-tight">
          Technological <br />
          <span className="text-primary italic">Landscape</span>
        </h1>
        <p className="text-on-surface-variant text-lg md:text-xl max-w-2xl mx-auto font-body leading-relaxed opacity-80">
          A non-linear architecture of logic and aesthetics, connected by years of academic excellence and iterative experimental grit.
        </p>
      </div>

      {/* Tech DNA Cluster */}
      <div className="relative w-full max-w-7xl mx-auto flex flex-col lg:flex-row lg:flex-wrap items-center justify-center gap-8 lg:gap-16">
        {/* Java Node */}
        <TechNode
          icon={FaJava}
          title="Java"
          subtitle="Foundational pillar of logic and architecture."
          integrity="95%"
          color="#FFD700"
          className="lg:w-72 lg:absolute lg:left-[5%] lg:top-[-100px]"
          delay={0.1}
        />

        {/* React Node (Central) */}
        <TechNode
          icon={FaReact}
          title="React"
          subtitle="Primary orchestrator of user experience and state-driven architecture."
          integrity="90%"
          color="#61DAFB"
          className="lg:w-96 lg:z-30 lg:scale-110"
          delay={0.2}
        />

        {/* Web Core Node */}
        <div className="lg:w-72 lg:absolute lg:right-[5%] lg:top-[-80px] group glass-card p-8 rounded-[2.5rem] border border-secondary/20 node-glow">
            <div className="flex -space-x-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-highest border border-white/10 flex items-center justify-center text-primary-fixed-dim font-black font-headline shadow-lg"><SiTailwindcss /></div>
                <div className="w-12 h-12 rounded-2xl bg-surface-container-highest border border-white/10 flex items-center justify-center text-secondary-fixed-dim font-black font-headline shadow-lg"><SiJavascript /></div>
                <div className="w-12 h-12 rounded-2xl bg-surface-container-highest border border-white/10 flex items-center justify-center text-tertiary-fixed-dim font-black font-headline shadow-lg"><FaCode /></div>
            </div>
            <h4 className="font-headline text-2xl font-bold text-white mb-2">Web Core</h4>
            <p className="text-on-surface-variant text-sm font-body mb-4">Atomic structure of the modern web.</p>
            <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-white/5 border border-white/10 rounded text-[9px] font-mono text-on-surface-variant uppercase">Tailwind</span>
                <span className="px-2 py-1 bg-white/5 border border-white/10 rounded text-[9px] font-mono text-on-surface-variant uppercase">ESNext</span>
            </div>
        </div>

        {/* Python Node */}
        <TechNode
          icon={FaPython}
          title="Python"
          subtitle="Logic processing and automated workflows."
          integrity="85%"
          color="#3776AB"
          className="lg:w-64 lg:absolute lg:left-[20%] lg:bottom-[-200px]"
          delay={0.3}
        />

        {/* MongoDB Node */}
        <TechNode
          icon={FaDatabase}
          title="MongoDB"
          subtitle="Persistence layer and document-driven logic."
          integrity="80%"
          color="#47A248"
          className="lg:w-64 lg:absolute lg:right-[20%] lg:bottom-[-200px]"
          delay={0.4}
        />
      </div>

      {/* Background Shards & Depth Elements */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/5 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

       {/* Institution Card Integrated below */}
       <div className="mt-64 w-full max-w-7xl mx-auto">
        <div className="glass-card p-12 rounded-[3rem] border border-white/5 relative overflow-hidden group hover:border-primary/20 transition-all duration-700 flex flex-col md:flex-row items-center gap-12">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative shrink-0">
                <div className="w-32 h-32 rounded-full border-2 border-secondary/20 flex items-center justify-center p-2 group-hover:scale-110 transition-transform duration-500">
                    <div className="w-full h-full rounded-full bg-secondary/10 flex items-center justify-center">
                        <span className="text-secondary text-5xl">🎓</span>
                    </div>
                </div>
            </div>
            <div className="relative flex-grow text-center md:text-left">
                <span className="font-mono text-xs text-secondary uppercase tracking-[0.3em] mb-2 block">Academic Pillar</span>
                <h3 className="font-headline text-3xl md:text-4xl text-white font-black mb-4">E.G.S. Pillay Engineering College</h3>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 items-center">
                    <span className="font-label text-sm text-on-surface-variant">Class of 2024</span>
                    <div className="h-4 w-[1px] bg-white/10 hidden md:block" />
                    <span className="bg-secondary/20 text-secondary px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase border border-secondary/30 shadow-[0_0_20px_rgba(255,89,227,0.15)]">First Class Distinction</span>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
