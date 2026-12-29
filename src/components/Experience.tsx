import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE_DATA, PERSONAL_INFO } from "../data/portfolioData";
import { motion } from "framer-motion";

function dateKey(duration: string) {
  const [month, year] = duration.split(" - ")[0].split("/");
  return Number(year) * 12 + Number(month);
}

export default function Experience() {
  const experiences = [...EXPERIENCE_DATA].sort((a, b) => dateKey(b.duration) - dateKey(a.duration));
  return (
    <section id="experience" className="section experience-section">
      <div className="shell experience-grid">
        <div className="experience-intro">
          <p className="eyebrow section-kicker"><span/> Career</p>
          <h2>Experience<span>.</span></h2>
          <p>Work across full-stack development, product engineering and design.</p>
          <a className="text-link" href={PERSONAL_INFO.resumeUrl} target="_blank" rel="noreferrer">View full resume <ArrowUpRight size={17}/></a>
        </div>
        <div className="experience-list">
          {experiences.map(item => (
            <motion.article className="experience-row" key={item.company} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}>
              <div className="experience-title">
                <p className="eyebrow experience-date">{item.duration}</p>
                <h3>{item.website ? <a href={item.website} target="_blank" rel="noreferrer">{item.company} <ArrowUpRight size={20}/></a> : item.company}</h3>
                <p>{item.role}</p>
              </div>
              <div><ul className="feature-list">{item.description.map(line => <li key={line}>{line}</li>)}</ul><p className="tech-line">{item.skills.join(" · ")}</p></div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
