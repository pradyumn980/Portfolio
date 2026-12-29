import { ACHIEVEMENTS, PERSONAL_INFO } from "../data/portfolioData";
import { ArrowUpRight } from "lucide-react";

export default function Achievements() {
  return (
    <section id="achievements" className="section achievements-section">
      <div className="shell">
        <div className="section-heading"><div><p className="eyebrow section-kicker"><span/> Progress & recognition</p><h2>Milestones<span>.</span></h2></div><div className="inline-links"><a href={PERSONAL_INFO.socials.leetcode} target="_blank" rel="noreferrer">LeetCode <ArrowUpRight size={15}/></a><a href={PERSONAL_INFO.socials.hackerrank} target="_blank" rel="noreferrer">HackerRank <ArrowUpRight size={15}/></a></div></div>
        <div className="achievement-list">
          {ACHIEVEMENTS.map(achievement => <div key={achievement.id}><strong>{achievement.value}{achievement.suffix}</strong><p>{achievement.label}</p></div>)}
        </div>
      </div>
    </section>
  );
}
