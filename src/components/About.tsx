import { GraduationCap, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { PERSONAL_INFO, STATS_CARDS } from "../data/portfolioData";
import Card3DTilt from "./Card3DTilt";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-28 relative overflow-hidden bg-slate-950/30 perspective-1000"
    >
      {/* Background radial glow */}
      <div className="absolute top-[25%] right-[5%] w-[350px] h-[350px] bg-cyan-500/8 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[5%] w-[350px] h-[350px] bg-blue-500/8 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-400 tracking-wider mb-3">
              <Sparkles size={12} />
              Identity & Background
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white">
              About Me
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 mx-auto mt-4 rounded-full" />
            <p className="text-sm sm:text-base text-textColorSecondary mt-4 max-w-xl mx-auto">
              Get to know my academic background, technical focus, and passion for engineering.
            </p>
          </motion.div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: 3D Holographic Identity Card */}
          <motion.div style={{ y: y1 }} className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm">
              <Card3DTilt
                maxTilt={15}
                scale={1.03}
                glowColor="rgba(6, 182, 212, 0.3)"
                className="w-full h-96 rounded-3xl"
              >
                {/* Glow Aura */}
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-blue-600 via-cyan-400 to-purple-600 opacity-60 blur-lg" />
                
                {/* Main 3D Card Body */}
                <div className="absolute inset-0 rounded-3xl bg-slate-900/90 border border-slate-700/70 flex flex-col justify-between p-7 backdrop-blur-xl overflow-hidden preserve-3d">
                  
                  {/* Visual Background Accent & Icon */}
                  <div
                    className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-cyan-500/10 to-transparent border-l border-b border-slate-800/80 rounded-bl-3xl flex items-center justify-center pointer-events-none"
                    style={{ transform: "translateZ(10px)" }}
                  >
                    <GraduationCap className="text-slate-700/40" size={70} />
                  </div>
                  
                  {/* Top Status & Title */}
                  <div className="relative" style={{ transform: "translateZ(30px)" }}>
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-red-500/80 shadow-sm" />
                      <span className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-sm" />
                      <span className="w-3 h-3 rounded-full bg-green-500/80 shadow-sm" />
                    </div>
                    <h3 className="text-2xl font-bold font-display text-white mt-8 tracking-wide">
                      B.Tech Student
                    </h3>
                    <p className="text-xs text-cyan-400 font-mono tracking-widest mt-1 font-semibold">
                      COMPUTER SCIENCE & ENGINEERING
                    </p>
                  </div>

                  {/* Bottom details */}
                  <div className="relative z-10" style={{ transform: "translateZ(25px)" }}>
                    <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mb-4" />
                    <p className="text-xs font-mono text-slate-300 leading-relaxed">
                      Analyzing algorithms, constructing scalable systems, and integrating AI workflows.
                    </p>
                    <div className="mt-5 flex items-center gap-2.5 pt-3 border-t border-slate-800/80">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                      <span className="text-[11px] font-mono text-emerald-300 tracking-wider font-semibold">
                        OPEN TO SDE OPPORTUNITIES
                      </span>
                    </div>
                  </div>

                </div>
              </Card3DTilt>
            </div>
          </motion.div>

          {/* Right Column: Bio details */}
          <motion.div style={{ y: y2 }} className="lg:col-span-7 flex flex-col">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-800/80 relative"
            >
              {/* Subtle top-right accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-tr-3xl filter blur-xl pointer-events-none" />

              <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">
                Passionate Full Stack Developer & AI Enthusiast
              </h3>
              
              <p className="text-base text-textColorSecondary mt-5 leading-relaxed">
                {PERSONAL_INFO.aboutText}
              </p>
              
              <div className="mt-8">
                <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-4 font-semibold">
                  Core Strengths & Specializations
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {PERSONAL_INFO.strengths.map((strength, index) => (
                    <motion.span
                      key={index}
                      whileHover={{ scale: 1.08, y: -2 }}
                      className="px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-700/80 text-xs font-mono font-medium text-slate-200 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-neon-cyan/30 transition-all cursor-default select-none backdrop-blur-md"
                    >
                      {strength}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>

        {/* 3D Floating Statistic Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {STATS_CARDS.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card3DTilt
                maxTilt={12}
                scale={1.03}
                glowColor="rgba(6, 182, 212, 0.25)"
                className="h-full rounded-2xl"
              >
                <div className="glass-panel border border-slate-800/80 p-6 rounded-2xl flex flex-col justify-between h-full hover:border-cyan-500/40 group transition-colors">
                  <span className="text-3xl sm:text-4xl font-extrabold font-display bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent group-hover:scale-105 origin-left transition-transform duration-300">
                    {card.value}
                  </span>
                  <div className="mt-3">
                    <span className="text-sm font-bold text-slate-200 font-display block">
                      {card.label}
                    </span>
                    <span className="text-xs font-mono text-slate-400 mt-1 block leading-snug">
                      {card.sub}
                    </span>
                  </div>
                </div>
              </Card3DTilt>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
