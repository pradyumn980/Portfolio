import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import confetti from "canvas-confetti";
import { Trophy, Sparkles } from "lucide-react";
import { ACHIEVEMENTS } from "../data/portfolioData";
import Card3DTilt from "./Card3DTilt";

export default function Achievements() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-80px" });

  const triggerConfetti = (_id: string) => {
    confetti({
      particleCount: 130,
      spread: 90,
      origin: { y: 0.6 },
      colors: ["#3B82F6", "#06B6D4", "#8B5CF6", "#22C55E", "#F59E0B"],
      disableForReducedMotion: true,
    });
  };

  return (
    <section
      id="achievements"
      className="py-28 relative overflow-hidden bg-slate-950/20 perspective-1500"
    >
      <div className="absolute top-[20%] left-[20%] w-[380px] h-[380px] bg-cyan-500/8 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[380px] h-[380px] bg-purple-600/8 rounded-full filter blur-[120px] pointer-events-none" />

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
              <Trophy size={12} />
              Key Benchmarks
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white">
              Milestones & Achievements
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 mx-auto mt-4 rounded-full" />
            <p className="text-sm sm:text-base text-textColorSecondary mt-4 max-w-xl mx-auto">
              A numeric summary of academic milestones, problem-solving stats, and project initiatives. Click any card to celebrate!
            </p>
          </motion.div>
        </div>

        {/* 3D Floating Counter Cards Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {ACHIEVEMENTS.map((ach, index) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 30, z: -30 }}
              whileInView={{ opacity: 1, y: 0, z: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="h-full"
            >
              <CounterCard
                achievement={ach}
                triggerInView={isInView}
                onClick={() => triggerConfetti(ach.id)}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

interface CounterCardProps {
  achievement: typeof ACHIEVEMENTS[0];
  triggerInView: boolean;
  onClick: () => void;
}

function CounterCard({ achievement, triggerInView, onClick }: CounterCardProps) {
  const [count, setCount] = useState(0);
  const Icon = achievement.icon;

  useEffect(() => {
    if (!triggerInView) return;

    let start = 0;
    const end = achievement.target;
    if (end === 0) return;

    const duration = 1500;
    const incrementTime = Math.max(Math.floor(duration / end), 20);
    
    const timer = setInterval(() => {
      const step = Math.max(Math.ceil(end / 40), 1);
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [triggerInView, achievement.target]);

  return (
    <Card3DTilt
      maxTilt={16}
      scale={1.04}
      glowColor="rgba(6, 182, 212, 0.3)"
      onClick={onClick}
      className="h-full rounded-2xl"
    >
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/50 hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] flex flex-col items-center text-center cursor-pointer select-none group transition-all duration-300 h-full justify-between preserve-3d">
        
        {/* Floating Icon Pod */}
        <div
          className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700/80 text-cyan-400 flex items-center justify-center mb-4 group-hover:text-slate-950 group-hover:bg-gradient-to-tr group-hover:from-blue-400 group-hover:to-cyan-400 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.8)] transition-all duration-300"
          style={{ transform: "translateZ(30px)" }}
        >
          <Icon size={20} />
        </div>
        
        {/* Metric Counter */}
        <div
          className="text-3xl sm:text-4xl font-extrabold font-display bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent my-2 drop-shadow-sm"
          style={{ transform: "translateZ(25px)" }}
        >
          {triggerInView ? count : 0}
          {achievement.suffix}
        </div>

        {/* Label description */}
        <p
          className="text-xs font-bold text-slate-200 tracking-wide mt-2 leading-snug font-display group-hover:text-cyan-300 transition-colors"
          style={{ transform: "translateZ(15px)" }}
        >
          {achievement.label}
        </p>

        {/* Click hint pill */}
        <div className="mt-4 pt-2 border-t border-slate-800/60 w-full flex items-center justify-center gap-1 text-[10px] font-mono text-slate-500 group-hover:text-cyan-400 transition-colors">
          <Sparkles size={10} />
          <span>Click to celebrate</span>
        </div>

      </div>
    </Card3DTilt>
  );
}
