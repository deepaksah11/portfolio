'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Sparkles, Terminal, Volume2, VolumeX, Menu, X } from 'lucide-react';
import { soundEngine } from '@/lib/audio';

interface HeaderHUDProps {
  onToggleAiModal: () => void;
  onToggleTerminal: () => void;
}

export default function HeaderHUD({ onToggleAiModal, onToggleTerminal }: HeaderHUDProps) {
  const [stardate, setStardate] = useState<string>('STARDATE 2026.231');
  const [isAudioEnabled, setIsAudioEnabled] = useState<boolean>(false);
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const utcString = now.toISOString().replace('T', ' // ').substring(0, 22);
      setStardate(`UTC ${utcString}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleAudioToggle = () => {
    const state = soundEngine.toggle();
    setIsAudioEnabled(state);
    setToastMsg(state ? 'AUDIO SYNTHESIZER ONLINE' : 'AUDIO SYNTHESIZER MUTED');
    setTimeout(() => setToastMsg(null), 2500);
  };

  return (
    <>
      {/* Audio Status Indicator Toast with Spring Entrance */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="fixed top-20 right-6 z-50 bg-[#080e1e]/90 border border-[#00f0ff]/50 text-[#00f0ff] px-4 py-2 rounded-md font-mono text-xs flex items-center gap-2 backdrop-blur-md shadow-glow-cyan"
          >
            <Volume2 className="w-4 h-4 animate-pulse" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOP TELEMETRY HUD HEADER */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-40 bg-[#030712]/75 backdrop-blur-md border-b border-[#00f0ff]/20 px-4 md:px-8 py-3"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand / Identity */}
          <div className="flex items-center space-x-3">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="relative flex items-center justify-center w-9 h-9 border border-[#00f0ff]/50 bg-[#00f0ff]/10 rounded cursor-pointer"
            >
              <Cpu className="w-5 h-5 text-[#00f0ff] animate-pulse" />
              <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#00ffaa] rounded-full shadow-[0_0_8px_#00ffaa]"></span>
            </motion.div>
            <div>
              <a
                href="#hero"
                onClick={() => soundEngine.play('click')}
                className="font-orbitron font-extrabold text-sm md:text-base tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-blue-300 to-[#7000ff] hover:brightness-125 transition"
              >
                DEEPAK.DEV<span className="text-[#00f0ff] text-xs">.v9.4</span>
              </a>
              <p className="font-mono text-[10px] text-slate-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ffaa] inline-block animate-ping"></span>
                JAVA BACKEND NODE ACTIVE
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6 font-mono text-xs text-slate-300">
            {[
              { href: '#matrix', num: '01.', label: '// MATRIX' },
              { href: '#projects', num: '02.', label: '// HOLODECK' },
              { href: '#terminal', num: '03.', label: '// CLI DECK' },
              { href: '#contact', num: '04.', label: '// TRANSMIT' },
            ].map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                onClick={() => soundEngine.play('click')}
                whileHover={{ scale: 1.08, color: '#00f0ff' }}
                className="hover:text-[#00f0ff] transition flex items-center gap-1 cursor-pointer"
              >
                <span className="text-[#00f0ff] font-bold">{link.num}</span>{link.label}
              </motion.a>
            ))}
          </nav>

          {/* System Controls */}
          <div className="flex items-center space-x-3">
            {/* Live UTC Stardate */}
            <div className="hidden lg:flex flex-col text-right font-mono text-[11px] text-slate-400 border-r border-[#00f0ff]/20 pr-4">
              <span className="text-[#00f0ff] font-semibold">{stardate}</span>
              <span className="text-[10px] text-slate-500">FPS: 60 // PING: 12ms</span>
            </div>

            {/* Gemini AI Neural Assistant Trigger */}
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(0, 255, 170, 0.25)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                soundEngine.play('click');
                onToggleAiModal();
              }}
              title="Launch DEEPAK-AI Neural Agent"
              className="px-3 py-1.5 border border-[#00ffaa]/50 rounded bg-[#00ffaa]/10 text-[#00ffaa] font-mono text-xs transition shadow-[0_0_15px_rgba(0,255,170,0.25)] flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
              <span className="hidden sm:inline">DEEPAK-AI</span>
              <span className="w-2 h-2 rounded-full bg-[#00ffaa] animate-pulse"></span>
            </motion.button>

            {/* CLI Terminal Quick Toggle */}
            <motion.button
              whileHover={{ scale: 1.08, borderColor: 'rgba(0, 240, 255, 0.8)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                soundEngine.play('click');
                onToggleTerminal();
              }}
              title="Open Neural CLI Deck"
              className="p-2 border border-[#00f0ff]/30 rounded bg-[#080e1e]/80 text-[#00f0ff] hover:bg-[#00f0ff]/20 transition shadow-glow-cyan cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
            </motion.button>

            {/* Audio FX Synthesizer Toggle */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAudioToggle}
              title="Toggle Sci-Fi Web Audio FX"
              className={`p-2 border rounded bg-[#080e1e]/80 transition cursor-pointer ${
                isAudioEnabled
                  ? 'border-[#00f0ff] text-[#00f0ff] shadow-glow-cyan'
                  : 'border-slate-700 text-slate-400 hover:text-[#00f0ff]'
              }`}
            >
              {isAudioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </motion.button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => {
                soundEngine.play('click');
                setMobileNavOpen(!mobileNavOpen);
              }}
              className="md:hidden p-2 text-[#00f0ff] border border-[#00f0ff]/30 rounded bg-[#080e1e]"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer with AnimatePresence */}
        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden pt-4 pb-2 border-t border-[#00f0ff]/20 mt-3 font-mono text-xs flex flex-col space-y-3"
            >
              <a
                href="#matrix"
                onClick={() => {
                  soundEngine.play('click');
                  setMobileNavOpen(false);
                }}
                className="text-slate-300 hover:text-[#00f0ff]"
              >
                01. // MATRIX (SKILLS)
              </a>
              <a
                href="#projects"
                onClick={() => {
                  soundEngine.play('click');
                  setMobileNavOpen(false);
                }}
                className="text-slate-300 hover:text-[#00f0ff]"
              >
                02. // HOLODECK (PROJECTS)
              </a>
              <a
                href="#terminal"
                onClick={() => {
                  soundEngine.play('click');
                  setMobileNavOpen(false);
                }}
                className="text-slate-300 hover:text-[#00f0ff]"
              >
                03. // CLI DECK
              </a>
              <a
                href="#contact"
                onClick={() => {
                  soundEngine.play('click');
                  setMobileNavOpen(false);
                }}
                className="text-slate-300 hover:text-[#00f0ff]"
              >
                04. // TRANSMIT (CONTACT)
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
