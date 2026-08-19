'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Layout, Database, Binary, Award, GraduationCap } from 'lucide-react';
import { SKILL_DATA, CERTIFICATIONS, EDUCATION } from '@/lib/portfolioData';
import { soundEngine } from '@/lib/audio';

export default function SkillMatrix() {
  const [activeTab, setActiveTab] = useState<string>('javaBackend');
  const currentSkillGroup = SKILL_DATA[activeTab] || SKILL_DATA.javaBackend;

  const handleTabChange = (key: string) => {
    soundEngine.play('click');
    setActiveTab(key);
  };

  return (
    <section id="matrix" className="py-20 px-4 md:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-[#00f0ff]/20 pb-4"
      >
        <div>
          <div className="font-mono text-xs text-[#00f0ff] mb-1 flex items-center gap-2">
            <span className="w-2 h-2 bg-[#00f0ff] rounded-full animate-ping"></span>
            TECHNICAL CAPABILITIES // MODULE 01
          </div>
          <h2 className="text-3xl md:text-5xl font-orbitron font-extrabold text-white">
            TECHNICAL <span className="text-[#00f0ff] glow-text-cyan">SKILL MATRIX</span>
          </h2>
        </div>
        <p className="font-mono text-xs text-slate-400 mt-2 md:mt-0 max-w-md">
          Core Java, Spring Boot microservices, REST APIs, database persistence, and full-stack web engineering competency mapping.
        </p>
      </motion.div>

      {/* Matrix Interactive Tabs & Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Skill Categories */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-4"
        >
          
          <div className="cyber-card p-6 rounded-lg space-y-4">
            <h3 className="font-orbitron font-bold text-lg text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[#00f0ff]" />
              PRIMARY DOMAINS
            </h3>
            
            {/* Category Selectors with hover physics */}
            <div className="space-y-3 font-mono text-xs">
              
              {/* Java Backend */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleTabChange('javaBackend')}
                className={`p-3 rounded cursor-pointer transition flex items-center justify-between border ${
                  activeTab === 'javaBackend'
                    ? 'border-[#00f0ff] bg-[#00f0ff]/10 shadow-glow-cyan'
                    : 'border-slate-800 bg-[#080e1e]/60 hover:border-[#00f0ff]/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Cpu className="w-4 h-4 text-[#00f0ff]" />
                  <div>
                    <div className="font-bold text-white">JAVA & BACKEND ARCHITECTURE</div>
                    <div className="text-[10px] text-slate-400">Core Java, Spring Boot, Spring MVC, Microservices</div>
                  </div>
                </div>
                <span className="text-[#00f0ff] font-bold">95%</span>
              </motion.div>

              {/* Full-Stack */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleTabChange('fullstack')}
                className={`p-3 rounded cursor-pointer transition flex items-center justify-between border ${
                  activeTab === 'fullstack'
                    ? 'border-[#7000ff] bg-[#7000ff]/15 shadow-glow-neon'
                    : 'border-slate-800 bg-[#080e1e]/60 hover:border-[#7000ff]/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Layout className="w-4 h-4 text-[#7000ff]" />
                  <div>
                    <div className="font-bold text-white">FULL-STACK & WEB ENGINES</div>
                    <div className="text-[10px] text-slate-400">React, Node.js, Express, Tailwind, Bootstrap</div>
                  </div>
                </div>
                <span className="text-[#7000ff] font-bold">92%</span>
              </motion.div>

              {/* Database */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleTabChange('database')}
                className={`p-3 rounded cursor-pointer transition flex items-center justify-between border ${
                  activeTab === 'database'
                    ? 'border-[#00ffaa] bg-[#00ffaa]/15 shadow-[0_0_20px_rgba(0,255,170,0.25)]'
                    : 'border-slate-800 bg-[#080e1e]/60 hover:border-[#00ffaa]/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Database className="w-4 h-4 text-[#00ffaa]" />
                  <div>
                    <div className="font-bold text-white">DATABASE & PERSISTENCE</div>
                    <div className="text-[10px] text-slate-400">MySQL, Spring Data JPA, MongoDB, Mongoose</div>
                  </div>
                </div>
                <span className="text-[#00ffaa] font-bold">93%</span>
              </motion.div>

              {/* DSA & Tools */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleTabChange('dsaTools')}
                className={`p-3 rounded cursor-pointer transition flex items-center justify-between border ${
                  activeTab === 'dsaTools'
                    ? 'border-[#ff0055] bg-[#ff0055]/15 shadow-glow-pink'
                    : 'border-slate-800 bg-[#080e1e]/60 hover:border-[#ff0055]/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Binary className="w-4 h-4 text-[#ff0055]" />
                  <div>
                    <div className="font-bold text-white">DSA, TOOLING & METHODOLOGY</div>
                    <div className="text-[10px] text-slate-400">DSA in Java, Git, Postman, Debugging, Figma</div>
                  </div>
                </div>
                <span className="text-[#ff0055] font-bold">94%</span>
              </motion.div>

            </div>
          </div>

          {/* Diagnostic Console Card */}
          <div className="cyber-card p-4 rounded-lg font-mono text-xs space-y-2">
            <div className="text-slate-400 text-[10px] flex justify-between border-b border-slate-800 pb-1">
              <span>ACTIVE SKILL NODE DIAGNOSTIC</span>
              <span className="text-[#00ffaa]">STATUS: OPTIMAL</span>
            </div>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-slate-300 text-[11px] leading-relaxed"
            >
              {currentSkillGroup.desc}
            </motion.div>
          </div>

        </motion.div>

        {/* Right: Dynamic Visualizer with AnimatePresence */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-4"
        >
          
          <div className="cyber-card p-6 rounded-lg flex flex-col justify-between">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h4 className="font-orbitron font-bold text-[#00f0ff] text-lg flex items-center gap-2">
                {currentSkillGroup.title}
              </h4>
              <span className="font-mono text-xs text-slate-500">PROFICIENCY MAPPING</span>
            </div>

            {/* Dynamic Skill Bars with AnimatePresence */}
            <div className="space-y-4 my-5 font-mono text-xs min-h-[180px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  {currentSkillGroup.items.map((item, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-slate-200">
                        <span>{item.name}</span>
                        <span className="font-bold text-[#00f0ff]">{item.val}</span>
                      </div>
                      <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800">
                        <motion.div
                          className={`${item.color} h-full rounded-full`}
                          initial={{ width: '0%' }}
                          animate={{ width: item.val }}
                          transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Tech Badges */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-2">
              {['#JAVA', '#SPRING_BOOT', '#MICROSERVICES', '#MYSQL_JPA', '#REACT_MERN'].map((tag, i) => (
                <motion.span
                  key={i}
                  whileHover={{ scale: 1.08, y: -2 }}
                  className="px-2.5 py-1 bg-[#080e1e] border border-[#00f0ff]/30 text-[#00f0ff] rounded text-[10px] font-mono cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Certifications & Education Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Certifications */}
            <motion.div
              whileHover={{ y: -2 }}
              className="cyber-card p-4 rounded-lg space-y-3 font-mono text-xs"
            >
              <div className="text-[#00ffaa] font-bold flex items-center gap-1.5 border-b border-slate-800 pb-2">
                <Award className="w-4 h-4" /> VERIFIED CERTIFICATIONS
              </div>
              {CERTIFICATIONS.map((cert, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-white font-semibold flex items-center justify-between">
                    <span className="text-[11px] truncate">{cert.title}</span>
                    <span className="text-[9px] text-[#00ffaa]">{cert.date}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 flex items-center justify-between">
                    <span>{cert.issuer}</span>
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#00f0ff] hover:underline"
                    >
                      View PDF →
                    </a>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Education */}
            <motion.div
              whileHover={{ y: -2 }}
              className="cyber-card p-4 rounded-lg space-y-3 font-mono text-xs"
            >
              <div className="text-[#00f0ff] font-bold flex items-center gap-1.5 border-b border-slate-800 pb-2">
                <GraduationCap className="w-4 h-4" /> ACADEMIC BACKGROUND
              </div>
              <div className="space-y-1">
                <div className="text-white font-semibold text-[11px]">{EDUCATION.degree}</div>
                <div className="text-[10px] text-[#00f0ff]">{EDUCATION.institution}</div>
                <div className="text-[10px] text-slate-400 flex justify-between pt-1">
                  <span>{EDUCATION.period}</span>
                  <span>{EDUCATION.location}</span>
                </div>
              </div>
            </motion.div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
