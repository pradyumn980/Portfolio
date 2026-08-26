import { useState, useRef } from "react";
import { Github, ExternalLink, Code2, Sparkles, Layers } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { PROJECTS_DATA } from "../data/portfolioData";
import Card3DTilt from "./Card3DTilt";

export default function Projects() {
  const [filter, setFilter] = useState<'All' | 'Full Stack' | 'AI & NLP'>('All');
  const sectionRef = useRef<HTMLElement>(null);

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (filter === 'All') return true;
    if (filter === 'AI & NLP') {
      return project.category === 'AI & NLP' || project.category === 'Full Stack & AI';
    }
    return project.category === filter;
  });

  const filterTabs: ('All' | 'Full Stack' | 'AI & NLP')[] = ['All', 'Full Stack', 'AI & NLP'];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundZ = useTransform(scrollYProgress, [0, 1], [-100, 50]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="py-28 relative overflow-hidden perspective-2000"
    >
      {/* 3D Ambient Depth Glow */}
      <motion.div
        style={{ z: backgroundZ }}
        className="absolute top-[20%] right-[15%] w-[450px] h-[450px] bg-cyan-500/8 rounded-full filter blur-[140px] pointer-events-none"
      />
      <motion.div
        style={{ z: backgroundZ }}
        className="absolute bottom-[20%] left-[15%] w-[450px] h-[450px] bg-blue-600/8 rounded-full filter blur-[140px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-400 tracking-wider mb-3">
              <Layers size={13} />
              Interactive 3D Gallery
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white">
              Featured Projects
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 mx-auto mt-4 rounded-full" />
            <p className="text-sm sm:text-base text-textColorSecondary mt-4 max-w-xl mx-auto">
              Explore my flagship software engineering projects, spanning real-time full-stack architectures and AI/NLP systems.
            </p>
          </motion.div>
        </div>

        {/* 3D Filter Tabs */}
        <div className="flex justify-center gap-3 mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-1.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-1.5 shadow-2xl backdrop-blur-xl"
          >
            {filterTabs.map((tab) => {
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`relative px-5 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "text-slate-950 font-bold"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeFilterPill"
                      className="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.6)]"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {tab}
                    {isActive && <Sparkles size={12} className="text-slate-950" />}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* 3D Interactive Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30, z: -50 }}
                animate={{ opacity: 1, scale: 1, y: 0, z: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20, z: -50 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="h-full"
              >
                <Card3DTilt
                  maxTilt={14}
                  scale={1.03}
                  glowColor="rgba(6, 182, 212, 0.3)"
                  className="h-full rounded-2xl"
                >
                  <div className="glass-panel rounded-2xl overflow-hidden group border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between h-full preserve-3d shadow-xl">
                    
                    {/* Visual Holographic Thumbnail Header */}
                    <div
                      className="relative h-48 bg-slate-950 flex flex-col justify-between p-6 overflow-hidden select-none preserve-3d"
                      style={{ transform: "translateZ(20px)" }}
                    >
                      {/* Grid & Holographic Scanner */}
                      <div className="absolute inset-0 grid-bg opacity-35 group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                      
                      {/* Accent glow orb */}
                      <div className="absolute top-[-20%] right-[-10%] w-44 h-44 bg-cyan-500/10 rounded-full filter blur-xl group-hover:bg-cyan-500/25 transition-colors" />

                      {/* Top tags */}
                      <div className="relative flex justify-between items-center z-10">
                        <span className="px-3 py-1 rounded-lg bg-slate-900/90 border border-cyan-500/30 text-[10px] font-mono text-cyan-300 tracking-wider shadow-sm font-semibold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                          {project.category.toUpperCase()}
                        </span>
                        <span className="text-slate-600 group-hover:text-cyan-400 group-hover:rotate-12 transition-all">
                          <Code2 size={18} />
                        </span>
                      </div>

                      {/* Project Name inside thumb with 3D Elevation */}
                      <div className="relative z-10" style={{ transform: "translateZ(15px)" }}>
                        <h3 className="text-2xl font-bold font-display text-white group-hover:text-cyan-300 transition-colors drop-shadow-md">
                          {project.title}
                        </h3>
                        <div className="flex flex-wrap gap-1.5 mt-2.5">
                          {project.tech.map((t, idx) => (
                            <span
                              key={idx}
                              className="text-[10px] font-mono text-slate-300 bg-slate-900/90 px-2.5 py-0.5 rounded-md border border-slate-700/60"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Content & Features */}
                    <div
                      className="p-6 flex flex-col justify-between flex-grow"
                      style={{ transform: "translateZ(15px)" }}
                    >
                      <div>
                        <p className="text-xs sm:text-sm text-textColorSecondary leading-relaxed">
                          {project.description}
                        </p>
                        
                        <ul className="space-y-2 mt-4">
                          {project.features.map((feature, fIdx) => (
                            <li
                              key={fIdx}
                              className="text-xs text-slate-300 flex items-start gap-2 leading-relaxed"
                            >
                              <span className="text-cyan-400 mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Action Buttons Footer */}
                      <div
                        className="flex gap-3 mt-6 pt-4 border-t border-slate-800/80"
                        style={{ transform: "translateZ(25px)" }}
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900/90 border border-slate-700 text-xs font-mono font-medium text-slate-200 hover:text-white hover:border-cyan-400 hover:shadow-neon-cyan/30 flex items-center justify-center gap-1.5 transition-all"
                        >
                          <Github size={14} />
                          <span>Code</span>
                        </a>
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-blue-500/20 border border-cyan-500/40 text-xs font-mono font-semibold text-cyan-300 hover:text-slate-950 hover:bg-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] flex items-center justify-center gap-1.5 transition-all group/btn"
                        >
                          <ExternalLink size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
                          <span>Live Demo</span>
                        </a>
                      </div>
                    </div>

                  </div>
                </Card3DTilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
