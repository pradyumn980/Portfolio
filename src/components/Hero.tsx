import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function Hero() {
  return (
    <section id="home" className="hero hero-band">
      <div className="shell">
        <div className="hero-grid">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="eyebrow hero-role"><span/> Full-stack development & AI</p>
            <h1>Pradyumn<br/>Agrahari<span>.</span></h1>
            <p className="hero-bio">{PERSONAL_INFO.bio}</p>
            <div className="hero-actions">
              <a href="#projects" className="action primary">Explore selected work <ArrowDown size={19}/></a>
              <a href={PERSONAL_INFO.resumeUrl} className="action secondary" target="_blank" rel="noreferrer">View resume <ArrowUpRight size={18}/></a>
            </div>
          </motion.div>
          <motion.figure className="portrait" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
            <div className="portrait-frame"><img src="/images/Pradyumn.webp" alt="Pradyumn Agrahari" fetchPriority="high" /></div>
            <figcaption><span>Pradyumn Agrahari</span><span>Software engineer</span></figcaption>
          </motion.figure>
        </div>
        <div className="hero-bottom">
          <p>B.Tech · Computer Science & Engineering</p>
          <div className="inline-links">
            <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a>
            <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a>
          </div>
        </div>
      </div>
    </section>
  );
}
