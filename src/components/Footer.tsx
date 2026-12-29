import { ArrowUp, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="footer dark-section">
      <div className="shell footer-inner">
        <a className="wordmark" href="#home"><span className="monogram">pa<span>.</span></span><span>Pradyumn Agrahari</span></a>
        <div className="inline-links">
          <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a>
          <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a>
        </div>
        <p>© {new Date().getFullYear()} Pradyumn Agrahari</p>
        <a className="text-link" href="#home">Back to top <ArrowUp size={16}/></a>
      </div>
    </footer>
  );
}
