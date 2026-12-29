import { useState } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || !formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    setLoading(true);
    setStatus("idle");
    const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000";
    try {
      const response = await fetch(`${backendUrl.replace(/\/$/, "")}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error("Failed to submit form");
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Backend submission failed:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };
  return (
    <section id="contact" className="section contact-section">
      <div className="shell contact-grid">
        <div>
          <p className="eyebrow section-kicker"><span/> Contact</p>
          <h2>Let's get<br />in touch<span>.</span></h2>
          <p className="about-text">Have a question, an opportunity, or want to collaborate on a project? Leave a message below.</p>
          <a className="contact-email" href={`mailto:${PERSONAL_INFO.socials.email}`}>{PERSONAL_INFO.socials.email} <ArrowUpRight size={22}/></a>
          <div className="inline-links contact-socials">
            {Object.entries(PERSONAL_INFO.socials).filter(([key]) => key !== "email").map(([key, url]) => <a key={key} href={url} target="_blank" rel="noreferrer">{({ github: "GitHub", linkedin: "LinkedIn", leetcode: "LeetCode", hackerrank: "HackerRank" } as Record<string, string>)[key]} <ArrowUpRight size={15}/></a>)}
          </div>
        </div>
        <form onSubmit={submit} className="contact-form" aria-busy={loading}>
          <h3>Send a message</h3>
          <label htmlFor="name">Name</label><input id="name" name="name" autoComplete="name" type="text" placeholder="Your name" required value={formData.name} onChange={handleChange}/>
          <label htmlFor="email">Email</label><input id="email" name="email" autoComplete="email" type="email" placeholder="Your email address" required value={formData.email} onChange={handleChange}/>
          <label htmlFor="message">Message</label><textarea id="message" name="message" rows={4} placeholder="Tell me what's on your mind" required value={formData.message} onChange={handleChange}/>
          <button className="action primary" type="submit" disabled={loading}>{loading ? "Sending…" : "Send message"} <ArrowRight size={20}/></button>
          <div aria-live="polite" role="status">{status === "success" && <p className="form-success">Message sent successfully. Thank you for reaching out!</p>}{status === "error" && <p className="form-error">Couldn't send your message. Please try again or email me directly.</p>}</div>
        </form>
      </div>
    </section>
  );
}
