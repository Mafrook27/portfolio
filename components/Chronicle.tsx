"use client";

import { useRef } from "react";
import { useScrollTimeline } from "@/hooks/useScrollTimeline";
import { motion } from "framer-motion";

const Milestone = ({
  year,
  title,
  company,
  description,
  tags,
  icon,
  side = "left",
  highlight = false,
  image = "",
}: {
  year: string;
  title: string;
  company: string;
  description: string;
  tags: string[];
  icon: string;
  side?: "left" | "right";
  highlight?: boolean;
  image?: string;
}) => {
  const milestoneRef = useRef<HTMLDivElement>(null);

  useScrollTimeline(
    (tl) => {
      tl.from(milestoneRef.current, {
        x: side === "left" ? -100 : 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    },
    {
      trigger: milestoneRef.current,
      start: "top 80%",
      once: true,
      scrub: false,
    }
  );

  return (
    <section
      ref={milestoneRef}
      className={`relative flex flex-col md:flex-row items-center justify-between gap-12 group mb-64 ${
        side === "right" ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className={`w-full md:w-5/12 hidden md:block ${side === "left" ? "text-right" : "text-left"}`}>
        <span className={`font-headline text-7xl font-bold transition-colors duration-500 ${
            side === "left"
            ? "text-outline-variant/20 group-hover:text-primary/20"
            : "text-outline-variant/20 group-hover:text-secondary/20"
        }`}>
          {year}
        </span>
      </div>

      {/* Central Node */}
      <div className={`absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full z-20 hidden md:block ring-8 ${
          side === "left" ? "bg-primary ring-primary/10" : "bg-secondary ring-secondary/10"
      }`} />

      <div className="w-full md:w-5/12 perspective-1000">
        <motion.div
            whileHover={{ scale: 1.02, rotateX: side === 'left' ? 5 : -5 }}
            className={`glass-panel p-8 rounded-2xl relative transition-all duration-500 border border-white/5 ${
            side === "left" ? "group-hover:border-primary/40" : "group-hover:border-secondary/40"
        }`}>
          {highlight && (
            <div className="absolute -top-4 -right-4 bg-gradient-to-br from-primary to-primary-container p-[2px] rounded-lg shadow-[0_0_20px_rgba(161,250,255,0.4)]">
              <div className="bg-background px-4 py-2 rounded-[6px]">
                <span className="font-headline font-black text-primary text-xl tracking-tighter italic">
                  FIRST CLASS
                </span>
              </div>
            </div>
          )}
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className={`font-label text-[10px] uppercase tracking-[0.2em] mb-2 block font-bold ${
                  side === "left" ? "text-primary" : "text-secondary"
              }`}>
                {side === "left" ? "Experience" : "Development"}
              </span>
              <h3 className="font-headline text-2xl font-bold text-foreground dark:text-white leading-tight">
                {title}
              </h3>
              <p className="font-body text-on-surface-variant text-sm">{company}</p>
            </div>
            <div className={`p-3 rounded-xl ${side === "left" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"}`}>
              <span className="text-2xl">{icon}</span>
            </div>
          </div>
          <p className="font-body text-on-surface-variant text-sm mb-6 leading-relaxed">
            {description}
          </p>
          {image && (
             <div className="relative h-48 w-full rounded-xl overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 mb-6">
                <img src={image} alt={title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-highest to-transparent opacity-60" />
             </div>
          )}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-md bg-surface-container-highest text-[10px] font-mono border border-outline-variant/20 text-on-surface-variant"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default function Chronicle() {
  const containerRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useScrollTimeline(
    (tl) => {
        tl.to(railRef.current, {
            scaleY: 1,
            ease: "none",
        });
    },
    {
      trigger: containerRef.current,
      start: "top center",
      end: "bottom center",
      scrub: true,
    }
  );

  return (
    <main id="chronicle" ref={containerRef} className="relative bg-surface-container-low py-32 px-4 md:px-0 min-h-screen">
      <header className="max-w-4xl mx-auto text-center mb-32">
          <h2 className="text-5xl md:text-8xl font-headline font-bold tracking-tighter text-foreground dark:text-white uppercase mb-8">
            The Chronicle
          </h2>
          <p className="text-on-surface-variant text-lg">Tracing the algorithmic journey from architectural foundations to high-velocity software engineering.</p>
      </header>

      {/* The Vertical Timeline Rail */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-outline-variant/30 hidden md:block origin-top scale-y-0" ref={railRef} />

      <div className="max-w-6xl mx-auto relative">
        <Milestone
          year="2025"
          title="Junior Software Engineer"
          company="Starlight Software Solutions"
          description="Driving performance-critical front-end architectures and scalable microservices. Orchestrating high-fidelity user experiences with architectural precision."
          tags={["React 18", "Node.js", "TypeScript", "AWS"]}
          icon="✨"
          side="left"
        />

        <Milestone
          year="2024-25"
          title="Technical Trainer"
          company="AI Technoskill / Livewire"
          description="Mentoring the next generation of engineers through intensive technical workshops. Bridging the gap between academic theory and industry implementation."
          tags={["Python", "System Design", "Mentorship"]}
          icon="🎓"
          side="right"
        />

        <Milestone
          year="2024"
          title="B.E. Engineering"
          company="E.G.S. Pillay Engineering College"
          description="Completed Bachelor of Engineering with First Class Distinction. Focused on Computer Science and Architectural System Design."
          tags={["Computer Science", "Architecture", "System Design"]}
          icon="🏛️"
          side="left"
          highlight={true}
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuBqDMthpumHksP9jLTz990p95AUZ9MNrpP8wcm5uekNsanAksgNZF5hCFISRTp35Nq1LIRDmgBwhobuqcdFS0WCFkhjRY-gADvKPIh8rRwEWGCisafgNuWRtd0jGFwWbZgF2z6rfnFgrtt02hBNcp-QYoTEImF8nZFyKKBVkHYw76H0PPYQexEtBxhJDWPravnysOsgHkHYD2o64FMMunNQoXc9TwDKjU4dMZBEB4jHX_hQoyQUvd0oUT8D-w6-FCbA5Vp0F3InvjA"
        />
      </div>
    </main>
  );
}
