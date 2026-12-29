import { useState } from "react";
import { ArrowUpRight, ArrowRight, Github, MapPin, CalendarCheck, ListOrdered, Film, Dumbbell, MessagesSquare, GraduationCap, Table2, Video, Search, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { PROJECTS_DATA, type ProjectItem } from "../data/portfolioData";

const filters = ["All", "Full Stack", "AI & NLP"] as const;
type Filter = typeof filters[number];

const artwork = [
  { icon: MapPin, title: "Find a salon.\nSkip the wait.", label: "Real-time booking", color: "booking" },
  { icon: Film, title: "Find your\nnext anime.", label: "Anime discovery", color: "anime" },
  { icon: Dumbbell, title: "Train with\na plan.", label: "Fitness recommendations", color: "fitness" },
  { icon: MessagesSquare, title: "Connect\nin real time.", label: "Live messaging", color: "chat" },
  { icon: GraduationCap, title: "Learn with\nAI.", label: "AI-assisted learning", color: "learn" },
  { icon: Table2, title: "From CSV\nto CRM.", label: "Data transformation", color: "data" },
  { icon: Video, title: "Ask a\nvideo.", label: "Transcript RAG", color: "video" },
];

function ProjectCover({ project, index, featured }: { project: ProjectItem; index: number; featured: boolean }) {
  const art = artwork[index % artwork.length];
  const Icon = art.icon;
  const hasPreview = /^(https?:\/\/|\/|images\/)/.test(project.image);
  return (
    <a href={project.live || project.github} target="_blank" rel="noreferrer" className={`project-cover art-${art.color}`} aria-label={`Open ${project.title}`}>
      {hasPreview ? <img className="cover-preview" src={project.image} alt={project.title + " project preview"} loading="lazy"/> : <>
        <span className="cover-top"><span>{art.label}</span><ArrowUpRight size={21}/></span>
        <div className="cover-composition">
          <span className="cover-main">{art.title}</span>
          <div className="cover-icon" aria-hidden="true"><Icon strokeWidth={1.25}/></div>
        </div>
        {index === 0 && featured && <div className="booking-flow" aria-hidden="true">
          <div><Search size={20}/> Discover</div><ArrowRight size={16}/><div><CalendarCheck size={20}/> Check slots</div><ArrowRight size={16}/><div><ListOrdered size={20}/> Join queue</div>
        </div>}
      </>}
    </a>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = PROJECTS_DATA.filter(p => filter === "All" || (filter === "AI & NLP" ? ["AI & NLP", "Full Stack & AI"].includes(p.category) : ["Full Stack", "Full Stack & AI"].includes(p.category)));
  const priority = ["NumberApp", "VidQuery AI", "AniVerse AI"];
  const ordered = [...visible].sort((a, b) => {
    const rank = (p: ProjectItem) => priority.includes(p.title) ? priority.indexOf(p.title) : priority.length + PROJECTS_DATA.indexOf(p);
    return rank(a) - rank(b);
  });
  return (
    <section id="projects" className="section work-section">
      <div className="shell">
        <div className="section-heading work-heading">
          <div><p className="eyebrow section-kicker"><span/> Portfolio</p><h2>Selected work<span>.</span></h2></div>
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map(f => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}
          </div>
        </div>
        <div className="project-list">
          {ordered.map((project, i) => {
            const originalIndex = PROJECTS_DATA.indexOf(project);
            const featured = i === 0;
            return (
              <motion.article key={project.title} className={`project-row ${featured ? "featured" : ""} ${i > 2 ? "compact-project" : ""}`} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: 0.35 }}>
                <ProjectCover project={project} index={originalIndex} featured={featured}/>
                <div className="project-detail">
                  <div className="project-meta"><span>{project.category}</span>{featured && <span className="featured-label"><Sparkles size={13}/> Featured project</span>}</div>
                  <h3>{project.title}</h3>
                  <p className="body-copy">{project.description}</p>
                  {featured ? <ul className="feature-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul> : <details className="project-features"><summary>Key features</summary><ul className="feature-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></details>}
                  <p className="tech-line">{project.tech.join(" · ")}</p>
                  <div className="inline-links project-links">
                    {project.live && <a className="project-demo" href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16}/></a>}
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> Source code <ArrowUpRight size={15}/></a>}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
