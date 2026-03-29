"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaWhatsapp, FaReddit, FaCopy, FaTerminal, FaShareAlt, FaComments } from "react-icons/fa";

export default function Contact() {
  const socialNexus = [
    {
      name: "GITHUB",
      handle: "@Mafrook27",
      icon: FaTerminal,
      color: "text-primary",
      borderColor: "group-hover:border-primary/50",
      shadowColor: "group-hover:shadow-[0_0_30px_rgba(161,250,255,0.15)]",
    },
    {
      name: "LINKEDIN",
      handle: "k-mafrook",
      icon: FaShareAlt,
      color: "text-tertiary",
      borderColor: "group-hover:border-tertiary/50",
      shadowColor: "group-hover:shadow-[0_0_30px_rgba(204,122,255,0.15)]",
    },
    {
      name: "WHATSAPP",
      handle: "Direct Uplink",
      icon: FaComments,
      color: "text-primary-container",
      borderColor: "group-hover:border-primary-container/50",
      shadowColor: "group-hover:shadow-[0_0_30px_rgba(0,244,254,0.15)]",
    },
    {
      name: "REDDIT",
      handle: "Community Thread",
      icon: FaReddit,
      color: "text-secondary",
      borderColor: "group-hover:border-secondary/50",
      shadowColor: "group-hover:shadow-[0_0_30px_rgba(255,89,227,0.15)]",
    },
  ];

  return (
    <section id="contact" className="relative pt-32 pb-24 px-6 md:pl-32 md:pr-12 min-h-screen cosmic-shards overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-secondary-container/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <header className="mb-16">
          <p className="font-label text-tertiary uppercase tracking-[0.3em] text-xs mb-4 font-bold">Establishing Uplink</p>
          <h2 className="font-headline text-6xl md:text-8xl font-bold tracking-tighter text-white leading-none uppercase">
            Neural Connect
          </h2>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column: Contact Form */}
          <motion.section
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-12 rounded-3xl border border-white/5 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-tertiary to-primary opacity-50" />
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2 group">
                <label className="font-mono text-xs text-primary uppercase tracking-widest pl-1 block font-bold">Name</label>
                <input
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-6 py-4 font-mono text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-outline-variant"
                  placeholder="IDENTITY //"
                  type="text"
                />
              </div>
              <div className="space-y-2 group">
                <label className="font-mono text-xs text-primary uppercase tracking-widest pl-1 block font-bold">Email</label>
                <input
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-6 py-4 font-mono text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-outline-variant"
                  placeholder="PROTOCOL_ADDR //"
                  type="email"
                />
              </div>
              <div className="space-y-2 group">
                <label className="font-mono text-xs text-primary uppercase tracking-widest pl-1 block font-bold">Message</label>
                <textarea
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-6 py-4 font-mono text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all resize-none placeholder:text-outline-variant"
                  placeholder="TRANSMIT_DATA_BUFFER //"
                  rows={5}
                ></textarea>
              </div>
              <button className="w-full group relative bg-transparent border-2 border-primary/20 py-4 rounded-xl overflow-hidden transition-all duration-300 hover:border-primary active:scale-[0.98]" type="submit">
                <span className="relative z-10 font-headline font-bold uppercase tracking-[0.2em] text-primary transition-colors duration-300 group-hover:text-surface-dim">
                  Send Message
                </span>
                <div className="absolute inset-0 bg-primary translate-y-full transition-transform duration-300 group-hover:translate-y-0" />
              </button>
            </form>
          </motion.section>

          {/* Right Column: Social Cluster & Technical */}
          <div className="space-y-12">
            {/* Digital Readout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-surface-container-high/50 border border-outline-variant/20 p-6 rounded-2xl flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_#a1faff]" />
                <p className="font-mono text-[10px] md:text-xs text-on-surface-variant tracking-tighter">
                  <span className="text-primary/70">ENCRYPTION: AES_256 //</span>
                  <span className="text-on-surface font-medium ml-2">Mafrooktkc@gmail.com</span>
                </p>
              </div>
              <FaCopy className="text-outline-variant text-sm cursor-pointer hover:text-primary transition-colors" />
            </motion.div>

            {/* Magnetic Cluster */}
            <div>
              <h3 className="font-label text-xs uppercase tracking-[0.2em] text-secondary mb-8 font-bold">Social Nexus</h3>
              <div className="flex flex-wrap gap-6">
                {socialNexus.map((social) => (
                  <motion.a
                    key={social.name}
                    href="#"
                    whileHover={{ scale: 1.1 }}
                    className="flex items-center gap-4 group cursor-pointer"
                  >
                    <div className={`w-16 h-16 rounded-full bg-surface-container-highest border border-outline-variant/20 flex items-center justify-center transition-all duration-500 ${social.borderColor} ${social.shadowColor}`}>
                      <social.icon className={`text-2xl text-on-surface-variant group-hover:${social.color} transition-colors`} />
                    </div>
                    <div>
                      <p className="font-headline text-xs font-bold text-on-surface leading-none mb-1">{social.name}</p>
                      <p className="font-mono text-[10px] text-outline-variant">{social.handle}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Visual Accent Card */}
            <div className="relative group h-64 rounded-3xl overflow-hidden border border-white/5">
                <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKeXtA6tPiOoRb7Z5QbrMZIQmY0NNR6wwL1Nd052MXwdeI3Huiof7onu3YPrDHAnSfqUkxPK9cqD-LBeLbnEZMb96GAkuKwwKqRF8251e-yDXkVjSU0b87T5irUkrWHh7Ia3geSM87KSOEIlYZGBDqZRIikErYHcqGQtFyjU8pPyvGWEJNiwcz8eaiIBTv-yfq57oMl_nvDINyJ9vKLVSCQB5CKIK3dyU40mjzkCjcbsJdp4aPApxHN1FsXaJH8KaY6NZmRFtU9Lg"
                    alt="Spatial Architecture Visual"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-6 left-6">
                    <p className="font-headline text-xl font-bold text-white tracking-tighter uppercase">Status: Open for Collaboration</p>
                    <p className="font-mono text-[10px] text-primary uppercase font-bold">Current Timezone: GMT +5:30</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
