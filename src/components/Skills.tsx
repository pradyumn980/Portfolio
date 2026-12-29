import { SKILLS_DATA } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="section skill-section">
      <div className="shell">
        <div className="section-heading"><div><p className="eyebrow section-kicker"><span/> Engineering toolkit</p><h2>Technical skills<span>.</span></h2></div></div>
        <div className="skill-list">
          {SKILLS_DATA.map(category => {
            const Icon = category.icon;
            return <div className="skill-row" key={category.title}><div className="skill-heading"><Icon size={23} strokeWidth={1.5}/><h3>{category.title}</h3></div><ul className="skill-items">{category.skills.map(skill => <li key={skill.name}>{skill.name}</li>)}</ul></div>;
          })}
        </div>
      </div>
    </section>
  );
}
