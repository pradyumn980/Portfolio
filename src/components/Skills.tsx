import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Cpu, Sparkles } from "lucide-react";
import { SKILLS_DATA } from "../data/portfolioData";
import Card3DTilt from "./Card3DTilt";

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-28 relative overflow-hidden perspective-1500"
    >
      {/* Ambient background glow */}
      <div className="absolute top-[20%] left-[15%] w-[400px] h-[400px] bg-purple-600/8 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[15%] w-[400px] h-[400px] bg-cyan-500/8 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-cyan-400 tracking-wider mb-3">
              <Cpu size={12} />
              Technical Ecosystem
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white">
              Skills & Technologies
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 mx-auto mt-4 rounded-full" />
            <p className="text-sm sm:text-base text-textColorSecondary mt-4 max-w-xl mx-auto">
              A comprehensive breakdown of my technical capabilities spanning front-end styling, backend services, databases, and AI modeling.
            </p>
          </motion.div>
        </div>

        {/* 3D Interactive Skills Constellation Grid */}
        <motion.div
          style={{ y: parallaxY }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SKILLS_DATA.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, z: -20 }}
                whileInView={{ opacity: 1, y: 0, z: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Card3DTilt
                  maxTilt={14}
                  scale={1.03}
                  glowColor="rgba(6, 182, 212, 0.25)"
                  className="h-full rounded-2xl"
                >
                  <div className="glass-panel p-7 rounded-2xl relative overflow-hidden group hover:border-cyan-500/40 transition-all duration-300 h-full flex flex-col justify-between preserve-3d">
                    
                    {/* Visual Category-Specific Glow Corner */}
                    <div
                      className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${category.color} opacity-[0.06] group-hover:opacity-[0.14] filter blur-xl transition-opacity pointer-events-none`}
                    />
                    
                    {/* Header detail with 3D Popout */}
                    <div>
                      <div
                        className="flex items-center gap-3.5 mb-6"
                        style={{ transform: "translateZ(25px)" }}
                      >
                        <div
                          className={`w-11 h-11 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center text-slate-950 font-bold shadow-lg group-hover:scale-110 transition-transform duration-300`}
                        >
                          <Icon size={20} className="text-slate-950" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold font-display text-white group-hover:text-cyan-300 transition-colors">
                            {category.title}
                          </h3>
                          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1 mt-0.5">
                            <Sparkles size={10} className="text-cyan-400" />
                            {category.skills.length} Technologies
                          </span>
                        </div>
                      </div>

                      {/* Skills tags subgrid with 3D Depth */}
                      <div
                        className="flex flex-wrap gap-2.5"
                        style={{ transform: "translateZ(20px)" }}
                      >
                        {category.skills.map((skill, sIdx) => (
                          <motion.div
                            key={sIdx}
                            whileHover={{ scale: 1.08, y: -2 }}
                            className="px-3.5 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-mono text-slate-300 flex items-center gap-2 hover:border-cyan-400/50 hover:bg-slate-800/90 hover:text-white transition-all select-none shadow-sm backdrop-blur-md cursor-default"
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${category.color} animate-pulse`}
                            />
                            <span>{skill.name}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom laser accent line */}
                    <div className="mt-6 pt-3 border-t border-slate-800/60 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                        Ready for Production
                      </span>
                      <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
                    </div>

                  </div>
                </Card3DTilt>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
