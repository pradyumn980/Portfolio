import { PERSONAL_INFO } from "../data/portfolioData";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="shell about-grid">
        <div className="about-heading">
          <p className="eyebrow section-kicker"><span/> About me</p>
          <h2>Building across<br/>the entire stack<span>.</span></h2>
        </div>
        <div className="about-story">
          <p className="about-text">{PERSONAL_INFO.aboutText}</p>
          <div className="strength-block">
            <p className="eyebrow">Core strengths</p>
            <p className="strengths">{PERSONAL_INFO.strengths.join(" / ")}</p>
          </div>
          <a className="text-link" href={PERSONAL_INFO.resumeUrl} target="_blank" rel="noreferrer">Read my resume <ArrowUpRight size={18}/></a>
        </div>
      </div>
    </section>
  );
}
