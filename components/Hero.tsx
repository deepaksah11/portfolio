'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Layers, Bot, Terminal, Code2 } from 'lucide-react';
import { soundEngine } from '@/lib/audio';
import { USER_PROFILE } from '@/lib/portfolioData';

interface HeroProps {
  onOpenAiModal: () => void;
  onOpenTerminal: () => void;
}

const TYPE_WORDS = [
  'JAVA BACKEND DEVELOPER',
  'SPRING BOOT & MICROSERVICES SPECIALIST',
  'FULL-STACK DEVELOPER (MERN + JAVA)',
  'DATA STRUCTURES & ALGORITHMS PRACTITIONER',
];

export default function Hero({ onOpenAiModal, onOpenTerminal }: HeroProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [memUsage, setMemUsage] = useState(24.8);

  // Typewriter effect
  useEffect(() => {
    const currentWord = TYPE_WORDS[wordIdx];
    let timeout: NodeJS.Timeout;

    if (isDeleting) {
      timeout = setTimeout(() => {
        setDisplayedText(currentWord.substring(0, displayedText.length - 1));
        if (displayedText.length - 1 === 0) {
          setIsDeleting(false);
          setWordIdx((prev) => (prev + 1) % TYPE_WORDS.length);
        }
      }, 35);
    } else {
      timeout = setTimeout(() => {
        setDisplayedText(currentWord.substring(0, displayedText.length + 1));
        if (displayedText.length + 1 === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 2200);
        }
      }, 70);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, wordIdx]);

  // Telemetry heap simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setMemUsage(parseFloat((22 + Math.random() * 5).toFixed(1)));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 md:px-8 relative py-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Hero Text Deck with Staggered Entrance */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          
          {/* Tactical Availability Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-[#00f0ff]/30 bg-[#00f0ff]/10 font-mono text-xs text-[#00f0ff] backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-ping"></span>
            <span>AVAILABLE FOR JAVA BACKEND & FULL-STACK ROLES</span>
          </motion.div>

          {/* Hero Name & Dynamic Title */}
          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-orbitron font-black tracking-tight text-white leading-none"
            >
              DEEPAK <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-cyan-200 to-[#7000ff] glow-text-cyan">SAH</span>
            </motion.h1>
            <div className="text-base sm:text-xl md:text-2xl font-mono text-[#00f0ff] font-semibold h-8 flex items-center">
              <span>{displayedText}</span>
              <span className="animate-pulse text-[#ff0055] font-bold">|</span>
            </div>
          </div>

          {/* Narrative Bio */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-slate-300 text-sm md:text-base max-w-2xl font-sans leading-relaxed"
          >
            {USER_PROFILE.summary}
          </motion.p>

          {/* System Capability Counters with Hover Bounce */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="grid grid-cols-3 gap-3 pt-2 max-w-lg font-mono"
          >
            <motion.div
              whileHover={{ scale: 1.04, y: -3 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              className="p-3 border border-[#00f0ff]/20 bg-[#080e1e]/60 rounded cyber-card cursor-default"
            >
              <div className="text-xl md:text-2xl font-bold text-[#00f0ff] font-orbitron">TOP 50</div>
              <div className="text-[11px] text-slate-400">VULTR HACKATHON</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.04, y: -3 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              className="p-3 border border-[#7000ff]/20 bg-[#080e1e]/60 rounded cyber-card cursor-default"
            >
              <div className="text-xl md:text-2xl font-bold text-[#7000ff] font-orbitron">3+ CORE</div>
              <div className="text-[11px] text-slate-400">PROD PROJECTS</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.04, y: -3 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              className="p-3 border border-[#00ffaa]/20 bg-[#080e1e]/60 rounded cyber-card cursor-default"
            >
              <div className="text-xl md:text-2xl font-bold text-[#00ffaa] font-orbitron">&lt;15ms</div>
              <div className="text-[11px] text-slate-400">API LATENCY</div>
            </motion.div>
          </motion.div>

          {/* Action Buttons with Spring Micro-Interactions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <motion.a
              href="#projects"
              onClick={() => soundEngine.play('click')}
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(0, 240, 255, 0.45)' }}
              whileTap={{ scale: 0.96 }}
              className="cyber-button px-6 py-3 text-xs md:text-sm flex items-center gap-2 cursor-pointer"
            >
              <Layers className="w-4 h-4" />
              EXPLORE PROJECTS
            </motion.a>

            <motion.button
              onClick={() => {
                soundEngine.play('click');
                onOpenAiModal();
              }}
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(0, 255, 170, 0.25)' }}
              whileTap={{ scale: 0.96 }}
              className="px-6 py-3 border border-[#00ffaa]/50 bg-[#00ffaa]/10 text-[#00ffaa] font-mono text-xs md:text-sm rounded transition flex items-center gap-2 shadow-[0_0_15px_rgba(0,255,170,0.2)] cursor-pointer"
            >
              <Bot className="w-4 h-4" />
              ASK DEEPAK&apos;S AI AGENT
            </motion.button>

            <motion.button
              onClick={() => {
                soundEngine.play('click');
                onOpenTerminal();
              }}
              whileHover={{ scale: 1.05, borderColor: 'rgba(0, 240, 255, 0.8)' }}
              whileTap={{ scale: 0.96 }}
              className="px-6 py-3 border border-slate-700 bg-[#080e1e]/90 text-slate-200 font-mono text-xs md:text-sm rounded transition flex items-center gap-2 hover:shadow-glow-cyan cursor-pointer"
            >
              <Terminal className="w-4 h-4 text-[#00f0ff]" />
              LAUNCH CLI DECK
            </motion.button>
          </motion.div>

        </motion.div>

        {/* Interactive Holographic Avatar Widget with Continuous Levitation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center"
          >
            
            {/* Rotating Cyber Rings */}
            <div className="absolute inset-0 border-2 border-dashed border-[#00f0ff]/30 rounded-full animate-spin-slow pointer-events-none"></div>
            <div className="absolute inset-4 border border-[#7000ff]/40 rounded-full animate-pulse pointer-events-none"></div>
            <div className="absolute inset-10 border border-[#ff0055]/30 rounded-full pointer-events-none"></div>

            {/* Central Hologram Card */}
            <motion.div
              whileHover={{ scale: 1.03, rotateZ: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="cyber-card w-64 h-64 sm:w-72 sm:h-72 rounded-full p-6 flex flex-col items-center justify-center text-center space-y-3 shadow-glow-cyan relative z-10"
            >
              
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#00f0ff] via-blue-600 to-[#7000ff] p-1 flex items-center justify-center shadow-glow-neon">
                  <div className="w-full h-full bg-[#030712] rounded-full flex items-center justify-center overflow-hidden">
                    <Code2 className="w-10 h-10 text-[#00f0ff] animate-pulse" />
                  </div>
                </div>
                <span className="absolute bottom-0 right-0 w-4 h-4 bg-[#00ffaa] border-2 border-[#030712] rounded-full shadow-[0_0_8px_#00ffaa]"></span>
              </div>

              <div>
                <h3 className="font-orbitron font-bold text-sm text-white">DEEPAK SAH</h3>
                <p className="font-mono text-[11px] text-[#00f0ff]">JAVA BACKEND & MERN</p>
              </div>

              {/* Real-Time Interactive Telemetry Widget */}
              <div className="w-full bg-[#080e1e]/80 border border-[#00f0ff]/30 rounded p-2 text-left font-mono text-[10px] space-y-1">
                <div className="flex justify-between text-slate-400">
                  <span>RUNTIME HEAP:</span>
                  <span className="text-[#00f0ff] font-bold">{memUsage} / 64 MB</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <motion.div
                    className="bg-[#00f0ff] h-full rounded-full"
                    animate={{ width: `${(memUsage / 64) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <div className="flex justify-between text-slate-400 pt-0.5">
                  <span>STACK:</span>
                  <span className="text-[#00ffaa] font-semibold">SPRING BOOT + REACT</span>
                </div>
              </div>

            </motion.div>

          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
