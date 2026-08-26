import { ArrowUp, Github, Linkedin, Code2, Award, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative py-14 border-t border-slate-900 bg-[#020617] overflow-hidden">
      
      {/* Light glow separator */}
      <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 z-20 relative">
        
        {/* Left Side: Brand Logo */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-500 to-cyan-400 p-[1px] shadow-[0_0_10px_rgba(6,182,212,0.4)]">
              <div className="w-full h-full bg-[#020617] rounded-[7px] flex items-center justify-center text-xs text-cyan-300 font-extrabold">
                P
              </div>
            </div>
            <span>Pradyumn Agrahari</span>
          </div>
          <p className="text-[10px] font-mono text-slate-400 mt-2 tracking-wider">
            CRAFTING IMMERSIVE 3D EXPERIENCES & SCALABLE SYSTEMS.
          </p>
        </div>

        {/* Center: Social Paths */}
        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:shadow-neon-cyan/30 transition-all"
            aria-label="GitHub Profile"
          >
            <Github size={17} />
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 hover:shadow-neon-cyan/30 transition-all"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={PERSONAL_INFO.socials.leetcode}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-yellow-400 hover:border-yellow-500/40 hover:shadow-[0_0_12px_rgba(234,179,8,0.3)] transition-all"
            aria-label="LeetCode Profile"
          >
            <Code2 size={17} />
          </a>
          <a
            href={PERSONAL_INFO.socials.hackerrank}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-green-400 hover:border-green-500/40 hover:shadow-[0_0_12px_rgba(34,197,94,0.3)] transition-all"
            aria-label="HackerRank Profile"
          >
            <Award size={17} />
          </a>
        </div>

        {/* Right Side: Back to Top & Copyright */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right gap-3">
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 hover:shadow-neon-cyan/40 flex items-center justify-center transition-all group cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
          
          <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1">
            <span>© {new Date().getFullYear()} Pradyumn Agrahari.</span>
            <Sparkles size={10} className="text-cyan-400 inline" />
          </p>
        </div>

      </div>
    </footer>
  );
}
