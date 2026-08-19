'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Send, CheckCircle2, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import { soundEngine } from '@/lib/audio';
import { USER_PROFILE } from '@/lib/portfolioData';

export default function Footer() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [isTransmitted, setIsTransmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    soundEngine.play('click');
    setIsTransmitting(true);

    setTimeout(() => {
      setIsTransmitting(false);
      setIsTransmitted(true);
      soundEngine.play('synth');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <footer id="contact" className="border-t border-[#00f0ff]/20 bg-[#030712] relative z-10 pt-16 pb-8 px-4 md:px-8 font-mono text-xs">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Contact Deck Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Transmit Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-2">
              <div className="text-[#ff0055] text-xs flex items-center gap-2">
                <span className="w-2 h-2 bg-[#ff0055] rounded-full animate-ping"></span>
                TRANSMISSION CHANNEL // MODULE 04
              </div>
              <h3 className="text-3xl font-orbitron font-extrabold text-white">
                INITIALIZE <span className="text-[#00f0ff] glow-text-cyan">TRANSMISSION</span>
              </h3>
              <p className="text-slate-400 font-sans text-sm leading-relaxed">
                Connect with Deepak Sah for Java Backend Developer roles, Spring Boot microservices engineering, and full-stack software development opportunities.
              </p>
            </div>

            <div className="space-y-3 text-slate-300 text-xs">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-3 p-3 bg-[#080e1e] border border-slate-800 rounded cyber-card"
              >
                <Mail className="w-4 h-4 text-[#00f0ff]" />
                <div>
                  <div className="text-[10px] text-slate-500">DIRECT EMAIL</div>
                  <a href={`mailto:${USER_PROFILE.email}`} className="text-white font-semibold hover:text-[#00f0ff] transition">
                    {USER_PROFILE.email}
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-3 p-3 bg-[#080e1e] border border-slate-800 rounded cyber-card"
              >
                <Phone className="w-4 h-4 text-[#00ffaa]" />
                <div>
                  <div className="text-[10px] text-slate-500">PHONE CONTACT</div>
                  <a href={`tel:${USER_PROFILE.phone}`} className="text-white font-semibold hover:text-[#00ffaa] transition">
                    {USER_PROFILE.phone}
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-3 p-3 bg-[#080e1e] border border-slate-800 rounded cyber-card"
              >
                <MapPin className="w-4 h-4 text-[#7000ff]" />
                <div>
                  <div className="text-[10px] text-slate-500">LOCATION & AVAILABILITY</div>
                  <div className="text-white font-semibold">{USER_PROFILE.location}</div>
                </div>
              </motion.div>
            </div>

            {/* Social Links with inline SVG icons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href={USER_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.play('click')}
                className="p-2.5 bg-[#080e1e] border border-slate-800 hover:border-[#00f0ff] rounded text-slate-300 hover:text-[#00f0ff] transition cursor-pointer flex items-center gap-1.5"
                title="GitHub"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                <span className="text-[11px]">github.com/deepaksah11</span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href={USER_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.play('click')}
                className="p-2.5 bg-[#080e1e] border border-slate-800 hover:border-[#00f0ff] rounded text-slate-300 hover:text-[#00f0ff] transition cursor-pointer flex items-center gap-1.5"
                title="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                <span className="text-[11px]">linkedin.com/in/deepaksah1199</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Transmit Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="cyber-card p-6 rounded-lg border border-[#00f0ff]/30 space-y-4">
              <div className="text-slate-400 text-xs flex justify-between border-b border-slate-800 pb-2">
                <span>ENCRYPTED DISPATCH CONSOLE // RECRUITER & COLLABORATION</span>
                <span className="text-[#00ffaa]">256-BIT SSL ACTIVE</span>
              </div>

              {isTransmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 bg-[#080e1e] border border-[#00ffaa]/50 rounded text-center space-y-3"
                >
                  <CheckCircle2 className="w-10 h-10 text-[#00ffaa] mx-auto animate-bounce" />
                  <div className="font-orbitron font-bold text-lg text-white">TRANSMISSION CONFIRMED</div>
                  <p className="text-slate-300 font-sans text-xs">
                    Your packet has been successfully routed. Deepak Sah will review your inquiry and respond promptly.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      soundEngine.play('click');
                      setIsTransmitted(false);
                    }}
                    className="px-4 py-2 bg-[#00ffaa]/20 border border-[#00ffaa]/50 text-[#00ffaa] rounded text-xs hover:bg-[#00ffaa] hover:text-[#030712] font-bold transition cursor-pointer"
                  >
                    SEND ANOTHER TRANSMISSION
                  </motion.button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400">YOUR NAME / RECRUITER</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. HR Manager / Lead Engineer"
                        className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-[#00f0ff]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400">CONTACT EMAIL</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. talent@company.com"
                        className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-[#00f0ff]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400">DISPATCH MESSAGE / ROLE DESCRIPTION</label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Outline role details, technical requirements, or collaboration scope..."
                      className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-[#00f0ff] resize-none"
                    ></textarea>
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isTransmitting}
                    className="w-full py-3 bg-[#00f0ff]/20 border border-[#00f0ff]/50 text-[#00f0ff] hover:bg-[#00f0ff] hover:text-[#030712] rounded font-bold transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isTransmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> TRANSMITTING MESSAGE...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> TRANSMIT MESSAGE TO DEEPAK
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>

        </div>

        {/* Bottom Telemetry Bar */}
        <div className="border-t border-slate-800/80 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500">
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-[#00f0ff]" />
            <span>DEEPAK SAH // JAVA BACKEND & FULL-STACK ENGINEER // 2026</span>
          </div>
          <div className="flex items-center space-x-4 text-[11px]">
            <span className="text-[#00ffaa]">SYS_HEALTH: 100%</span>
            <span>SECURITY: E2EE</span>
            <motion.a
              href="#hero"
              whileHover={{ scale: 1.08, color: '#00f0ff' }}
              onClick={() => soundEngine.play('click')}
              className="text-[#00f0ff] hover:underline cursor-pointer"
            >
              RETURN TO TOP ↑
            </motion.a>
          </div>
        </div>

      </div>
    </footer>
  );
}
