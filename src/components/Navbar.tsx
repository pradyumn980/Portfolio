import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

const sections = [
  ["home", "Home"], ["projects", "Work"], ["experience", "Experience"],
  ["about", "About"], ["skills", "Skills"],
  ["achievements", "Achievements"], ["contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-25% 0px -55% 0px" });
    sections.forEach(([id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => { observer.disconnect(); window.removeEventListener("keydown", close); };
  }, []);
  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <a className="wordmark" href="#home" onClick={() => setOpen(false)} aria-label={PERSONAL_INFO.name + " home"}>
          <span className="monogram">pa<span>.</span></span><span className="brand-name">Pradyumn<br />Agrahari</span>
        </a>
        <button className="menu-toggle" aria-expanded={open} aria-controls="site-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="site-nav" className={open ? "site-nav open" : "site-nav"} aria-label="Main navigation">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? "location" : undefined}>{label}</a>
          ))}
          <a className="nav-resume" href={PERSONAL_INFO.resumeUrl} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={15}/></a>
        </nav>
      </div>
    </header>
  );
}
