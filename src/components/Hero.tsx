import { useEffect, useState, useRef } from "react";
import { Code2, Globe, Database, Terminal, FileText, Cpu, Github, Linkedin, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PERSONAL_INFO } from "../data/portfolioData";
import Card3DTilt from "./Card3DTilt";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  // Scroll-based 3D depth transformation
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroZ = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.4, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  // Typewriter logic
  useEffect(() => {
    const currentTagline = PERSONAL_INFO.taglines[taglineIndex];
    let timer: number;

    const handleTyping = () => {
      if (!isDeleting) {
        setTypedText(currentTagline.substring(0, typedText.length + 1));
        if (typedText === currentTagline) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
        } else {
          timer = setTimeout(handleTyping, 100);
        }
      } else {
        setTypedText(currentTagline.substring(0, typedText.length - 1));
        if (typedText === "") {
          setIsDeleting(false);
          setTaglineIndex((prev) => (prev + 1) % PERSONAL_INFO.taglines.length);
        } else {
          timer = setTimeout(handleTyping, 40);
        }
      }
    };

    timer = setTimeout(handleTyping, isDeleting ? 40 : 100);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, taglineIndex]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  // Tech icons orbiting list
  const techOrbits = [
    { name: "React", icon: Globe, color: "text-blue-400 border-blue-500/30 bg-blue-950/60 shadow-blue-500/20", pos: "top-[-8%] left-[10%]", delay: 0 },
    { name: "Node.js", icon: Code2, color: "text-emerald-400 border-emerald-500/30 bg-emerald-950/60 shadow-emerald-500/20", pos: "top-[15%] right-[-10%]", delay: 1.5 },
    { name: "TypeScript", icon: Code2, color: "text-cyan-400 border-cyan-500/30 bg-cyan-950/60 shadow-cyan-500/20", pos: "bottom-[12%] right-[5%]", delay: 0.8 },
    { name: "MongoDB", icon: Database, color: "text-green-500 border-green-500/30 bg-green-950/60 shadow-green-500/20", pos: "bottom-[-6%] left-[15%]", delay: 2.2 },
    { name: "Java", icon: Terminal, color: "text-rose-400 border-rose-500/30 bg-rose-950/60 shadow-rose-500/20", pos: "top-[42%] left-[-15%]", delay: 1.2 },
    { name: "Python", icon: Cpu, color: "text-amber-400 border-amber-500/30 bg-amber-950/60 shadow-amber-500/20", pos: "bottom-[42%] right-[-12%]", delay: 1.9 },
  ];

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden perspective-1500"
    >
      

      {/* Cyber Grid Backdrop */}
      <div className="absolute inset-0 grid-bg grid-mask-radial opacity-30 pointer-events-none z-0" />

      {/* Ambient Neon Blobs */}
      <div className="absolute top-[15%] left-[8%] w-[420px] h-[420px] bg-cyan-500/10 rounded-full filter blur-[120px] animate-pulse-slow pointer-events-none z-0" />
      <div className="absolute bottom-[15%] right-[8%] w-[420px] h-[420px] bg-purple-600/10 rounded-full filter blur-[120px] animate-pulse-slow pointer-events-none z-0" style={{ animationDelay: '3s' }} />

      {/* Main 3D Space Container */}
      <motion.div
        style={{
          z: heroZ,
          scale: heroScale,
          opacity: heroOpacity,
          transformStyle: "preserve-3d",
        }}
        className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 relative"
      >
        
        {/* Left: Introduction Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left order-2 lg:order-1">
          
          <motion.div
            initial={{ opacity: 0, y: 20, z: -30 }}
            animate={{ opacity: 1, y: 0, z: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 tracking-wider mb-6 shadow-neon-cyan/20 backdrop-blur-md">
              <Sparkles size={13} className="text-cyan-400 animate-pulse" />
              Welcome to my digital space
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25, z: -40 }}
            animate={{ opacity: 1, y: 0, z: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-display leading-[1.08] text-white tracking-tight"
          >
            {PERSONAL_INFO.title}{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent block mt-2 drop-shadow-[0_0_35px_rgba(6,182,212,0.3)]">
              {PERSONAL_INFO.name}
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20, z: -20 }}
            animate={{ opacity: 1, y: 0, z: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-10 sm:h-12 flex items-center mt-5"
          >
            <span className="text-xl sm:text-2xl font-mono text-slate-400">I am a&nbsp;</span>
            <span className="text-xl sm:text-2xl font-mono font-bold text-cyan-300 border-r-2 border-cyan-400 animate-pulse pr-1.5 drop-shadow-[0_0_12px_rgba(6,182,212,0.6)]">
              {typedText}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20, z: -10 }}
            animate={{ opacity: 1, y: 0, z: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-textColorSecondary mt-6 max-w-xl leading-relaxed"
          >
            {PERSONAL_INFO.bio}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20, z: 0 }}
            animate={{ opacity: 1, y: 0, z: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 mt-8"
          >
            <button
              onClick={() => scrollToSection("projects")}
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 text-slate-950 font-bold hover:shadow-neon-cyan hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 flex items-center gap-2 group cursor-pointer relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10">View 3D Projects</span>
            </button>
            
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="px-7 py-3.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-slate-200 font-semibold hover:border-cyan-400/60 hover:text-white flex items-center gap-2 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 backdrop-blur-md group hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]"
            >
              <FileText size={18} className="text-cyan-400 group-hover:rotate-6 transition-transform" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex items-center gap-4 mt-10"
          >
            <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Connect:</span>
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:shadow-neon-cyan transition-all"
              aria-label="GitHub Profile"
            >
              <Github size={18} />
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:shadow-neon-cyan transition-all"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={18} />
            </a>
          </motion.div>
        </div>

        {/* Right: 3D Holographic Profile Tilt Card & Orbiting Satellites */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2 mt-8 lg:mt-0">
          <Card3DTilt
            maxTilt={16}
            scale={1.04}
            glowColor="rgba(6, 182, 212, 0.35)"
            className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full flex items-center justify-center"
          >
            {/* Spinning Holographic Gradient Aura Ring */}
            <div
              className="absolute -inset-2 rounded-full bg-gradient-to-tr from-blue-500 via-cyan-400 to-purple-600 opacity-70 filter blur-md animate-spin"
              style={{ animationDuration: "10s" }}
            />

            {/* Glowing Border Frame */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500 via-cyan-400 to-purple-500 p-[3px] shadow-[0_0_30px_rgba(6,182,212,0.4)]">
              {/* Profile Image Container */}
              <div className="w-full h-full rounded-full bg-[#020617] flex items-center justify-center overflow-hidden relative">
                <img
                  src="images/Pradyumn.jpeg"
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover select-none scale-105"
                />
                {/* 3D Holographic scan line */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent animate-pulse-slow pointer-events-none" />
              </div>
            </div>

            {/* 3D Orbiting Satellites */}
            {techOrbits.map((orbit, index) => {
              const Icon = orbit.icon;
              return (
                <motion.div
                  key={index}
                  className={`absolute ${orbit.pos} glass-panel border ${orbit.color} px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-lg select-none backdrop-blur-xl z-40`}
                  style={{
                    transform: "translateZ(45px)",
                  }}
                  animate={{
                    y: [0, -12, 0],
                    rotate: [0, index % 2 === 0 ? 3 : -3, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 4.5 + index * 0.5,
                    ease: "easeInOut",
                    delay: orbit.delay,
                  }}
                >
                  <Icon size={14} className="animate-pulse" />
                  <span className="text-xs font-mono font-medium text-slate-200">{orbit.name}</span>
                </motion.div>
              );
            })}
          </Card3DTilt>
        </div>

      </motion.div>

      {/* 3D Scroll Down Indicator */}
      <motion.div
        style={{ opacity: heroOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20 group"
        onClick={() => scrollToSection("about")}
      >
        <span className="text-[11px] font-mono tracking-widest text-slate-500 uppercase group-hover:text-cyan-400 transition-colors">
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border border-slate-700 group-hover:border-cyan-400/60 flex justify-center p-1.5 transition-colors shadow-sm"
        >
          <div className="w-1 h-2 rounded-full bg-cyan-400 shadow-neon-cyan" />
        </motion.div>
      </motion.div>

    </section>
  );
}
