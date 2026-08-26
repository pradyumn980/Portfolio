import { useState, useRef } from "react";
import { Mail, Send, Linkedin, Github, Code2, Award, CheckCircle, AlertCircle, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import { PERSONAL_INFO } from "../data/portfolioData";
import Card3DTilt from "./Card3DTilt";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setStatus('idle');

    const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000";

    try {
      const response = await fetch(`${backendUrl}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      setLoading(false);
      setStatus('success');
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Backend submission failed:", error);
      setLoading(false);
      setStatus('error');
    }
  };

  const socialLinks = [
    { name: "LinkedIn", url: PERSONAL_INFO.socials.linkedin, icon: Linkedin, color: "hover:text-cyan-400 hover:border-cyan-500/50" },
    { name: "GitHub", url: PERSONAL_INFO.socials.github, icon: Github, color: "hover:text-white hover:border-slate-500" },
    { name: "LeetCode", url: PERSONAL_INFO.socials.leetcode, icon: Code2, color: "hover:text-yellow-400 hover:border-yellow-500/50" },
    { name: "HackerRank", url: PERSONAL_INFO.socials.hackerrank, icon: Award, color: "hover:text-green-400 hover:border-green-500/50" },
  ];

  return (
    <section
      id="contact"
      className="py-28 relative overflow-hidden perspective-1500"
    >
      {/* 3D Background radial glow fields */}
      <div className="absolute top-[25%] left-[10%] w-[420px] h-[420px] bg-cyan-500/8 rounded-full filter blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[25%] right-[10%] w-[420px] h-[420px] bg-purple-600/8 rounded-full filter blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-semibold text-cyan-400 tracking-wider mb-3">
              <MessageSquare size={12} />
              Open Communications
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display text-white">
              Get in Touch
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 mx-auto mt-4 rounded-full" />
            <p className="text-sm sm:text-base text-textColorSecondary mt-4 max-w-xl mx-auto">
              Have a question, an opportunity, or want to collaborate on a project? Leave a message below.
            </p>
          </motion.div>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct coordinates info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold font-display text-white">
                Let's talk about projects
              </h3>
              <p className="text-sm sm:text-base text-textColorSecondary mt-4 leading-relaxed max-w-md">
                I'm currently looking for Software Development Engineer (SDE) opportunities. Let's build something epic together.
              </p>

              {/* Email direct card with 3D Tilt */}
              <div className="mt-8">
                <Card3DTilt
                  maxTilt={12}
                  scale={1.03}
                  glowColor="rgba(6, 182, 212, 0.3)"
                  className="rounded-2xl"
                >
                  <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-4 hover:border-cyan-500/50 transition-colors backdrop-blur-xl shadow-lg">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-500 to-cyan-400 text-slate-950 flex items-center justify-center font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)] shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Direct Email</p>
                      <a
                        href={`mailto:${PERSONAL_INFO.socials.email}`}
                        className="text-sm sm:text-base font-semibold text-slate-100 hover:text-cyan-300 transition-colors block"
                      >
                        {PERSONAL_INFO.socials.email}
                      </a>
                    </div>
                  </div>
                </Card3DTilt>
              </div>
            </motion.div>

            {/* Social Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-4">
                Connect Across Platforms
              </h4>
              <div className="grid grid-cols-2 gap-3.5">
                {socialLinks.map((link, idx) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/90 text-slate-300 text-xs font-mono flex items-center gap-2.5 hover:bg-slate-800/90 hover:shadow-neon-cyan/20 ${link.color} transition-all duration-300 backdrop-blur-md`}
                    >
                      <Icon size={16} />
                      <span className="font-medium">{link.name}</span>
                    </a>
                  );
                })}
              </div>
            </motion.div>

          </div>

          {/* Right Column: 3D Glassmorphic Contact Console */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <Card3DTilt
              maxTilt={8}
              scale={1.01}
              glowColor="rgba(6, 182, 212, 0.2)"
              className="rounded-3xl"
            >
              <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-800/90 shadow-2xl relative preserve-3d">
                <form
                  ref={formRef}
                  onSubmit={sendEmail}
                  className="space-y-6"
                  style={{ transform: "translateZ(15px)" }}
                >
                  
                  {/* Name Input */}
                  <div className="flex flex-col">
                    <label htmlFor="name" className="text-xs font-mono text-slate-300 uppercase tracking-wider mb-2 font-medium">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your name"
                      className="px-4 py-3.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all shadow-inner"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col">
                    <label htmlFor="email" className="text-xs font-mono text-slate-300 uppercase tracking-wider mb-2 font-medium">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email address"
                      className="px-4 py-3.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all shadow-inner"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="flex flex-col">
                    <label htmlFor="message" className="text-xs font-mono text-slate-300 uppercase tracking-wider mb-2 font-medium">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Write your message or inquiry here..."
                      className="px-4 py-3.5 rounded-xl bg-slate-950/90 border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all resize-none shadow-inner"
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 text-slate-950 font-bold hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 text-sm tracking-wide group"
                  >
                    {loading ? (
                      <span className="w-5 h-5 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </button>

                  {/* Status toasts */}
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm flex items-center gap-2.5 shadow-md"
                    >
                      <CheckCircle size={16} />
                      <span>Message sent successfully! Thank you for reaching out.</span>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs sm:text-sm flex items-center gap-2.5 shadow-md"
                    >
                      <AlertCircle size={16} />
                      <span>Oops! Something went wrong while submitting. Please try again or email directly.</span>
                    </motion.div>
                  )}

                </form>
              </div>
            </Card3DTilt>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
