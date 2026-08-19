'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2 } from 'lucide-react';
import { TerminalEntry } from '@/lib/types';
import { soundEngine } from '@/lib/audio';

interface TerminalDeckProps {
  isOpen: boolean;
  onClose: () => void;
  onTriggerAi: (prompt: string) => void;
}

export default function TerminalDeck({ isOpen, onClose, onTriggerAi }: TerminalDeckProps) {
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 'init-1',
      type: 'response',
      content: 'DEEPAK-NEXUS CYBERNETIC CLI TERMINAL [VERSION 9.4.2]\nUser session authenticated for: deepaksah11 (Java & Full-Stack Developer)\nType "help" to display available commands.',
    },
  ]);
  const [commandInput, setCommandInput] = useState('');
  const [isMaximized, setIsMaximized] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [entries]);

  const handleCommand = () => {
    const rawCmd = commandInput.trim();
    if (!rawCmd) return;

    soundEngine.play('click');
    const userEntry: TerminalEntry = {
      id: Math.random().toString(),
      type: 'user',
      command: rawCmd,
      content: rawCmd,
    };

    const cmd = rawCmd.toLowerCase();
    let respContent = '';
    let isError = false;

    if (cmd.startsWith('ai ') || cmd.startsWith('ask ')) {
      const query = rawCmd.replace(/^(ai|ask)\s+/i, '');
      onTriggerAi(query);
      respContent = `Redirecting query to DEEPAK-AI Engine: "${query}"...`;
    } else if (cmd.startsWith('speak ')) {
      const speech = rawCmd.substring(6);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance(speech);
        window.speechSynthesis.speak(u);
      }
      respContent = `Synthesizing audio voice transmission: "${speech}"...`;
    } else {
      switch (cmd) {
        case 'help':
          respContent = `Available Commands:
  • ai <query>       : Query Deepak's Neural AI Agent
  • speak <text>     : Synthesize TTS Audio transmission
  • stack            : Print primary technologies & frameworks
  • projects         : Navigate to Holodeck Project Vault
  • edu              : Display academic background
  • certs            : List verified certifications
  • contact          : Display contact credentials
  • status           : Print system telemetry diagnostics
  • audio            : Toggle Web Audio sound synthesizer
  • clear            : Clear console buffer`;
          break;
        case 'stack':
          respContent = `[DEEPAK SAH // TECHNICAL STACK]:
  Backend   : Java (Core, OOP, Multithreading), Spring Boot, Spring MVC, Microservices, Spring Security (JWT, OAuth2), REST APIs, Maven
  Frontend  : React, Node.js, Express.js, JavaScript, HTML5, CSS3, Tailwind CSS, Bootstrap, Material UI
  Database  : MySQL, Spring Data JPA, Hibernate, MongoDB, Mongoose
  Core & DSA: Data Structures & Algorithms (Java), Problem Solving, Git, GitHub, Postman, Debugging, Figma`;
          break;
        case 'edu':
          respContent = `[ACADEMIC BACKGROUND]:
  Degree      : Bachelor of Computer Application (BCA)
  Institution : Chaudhary Charan Singh University (Global Institute of Information Technology)
  Period      : August 2023 – June 2026
  Location    : Meerut, Uttar Pradesh, India`;
          break;
        case 'certs':
          respContent = `[VERIFIED CERTIFICATIONS]:
  1. Full Stack Web Development (Delta) – Apna College (July 2025)
  2. Data Structures & Algorithms in Java (Alpha) – Apna College (Feb 2025)`;
          break;
        case 'projects':
          window.location.href = '#projects';
          respContent = 'Navigating to #projects...';
          break;
        case 'contact':
          respContent = `[CONTACT CREDENTIALS]:
  Email    : sahdeepak1199@gmail.com
  Phone    : +91 9910630819
  GitHub   : https://github.com/deepaksah11
  LinkedIn : https://linkedin.com/in/deepaksah1199
  Location : Noida, Uttar Pradesh, India // Remote`;
          break;
        case 'status':
          respContent = '[STATUS]: ALL SYSTEMS OPTIMAL // LATENCY: 12ms // DEEPAK-AI: LINKED // SPRING BOOT NODES: ACTIVE';
          break;
        case 'audio': {
          const active = soundEngine.toggle();
          respContent = `Web Audio Synthesizer: ${active ? 'ONLINE' : 'MUTED'}`;
          break;
        }
        case 'clear':
          setEntries([]);
          setCommandInput('');
          return;
        default:
          respContent = `Command not recognized: '${cmd}'. Type 'help' for available commands.`;
          isError = true;
          soundEngine.play('error');
      }
    }

    const responseEntry: TerminalEntry = {
      id: Math.random().toString(),
      type: isError ? 'error' : 'response',
      content: respContent,
    };

    setEntries((prev) => [...prev, userEntry, responseEntry]);
    setCommandInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#030712]/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 25 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className={`cyber-card w-full rounded-lg border border-[#00f0ff] shadow-glow-cyan flex flex-col transition-all duration-300 ${
              isMaximized ? 'max-w-6xl h-[90vh]' : 'max-w-3xl h-[520px]'
            }`}
          >
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#00f0ff]/30 bg-[#080e1e]">
              <div className="flex items-center space-x-2 font-mono text-xs text-[#00f0ff]">
                <TerminalIcon className="w-4 h-4 text-[#00f0ff]" />
                <span className="font-bold">DEEPAK-CLI // NEURAL COMMAND DECK</span>
                <span className="text-[10px] text-slate-500 hidden sm:inline">java::x86_64</span>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsMaximized(!isMaximized)}
                  className="text-slate-400 hover:text-[#00f0ff] p-1 cursor-pointer"
                >
                  {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <motion.button
                  whileHover={{ scale: 1.15, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    soundEngine.play('click');
                    onClose();
                  }}
                  className="text-slate-400 hover:text-[#ff0055] p-1 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>
            </div>

            {/* Terminal Body */}
            <div
              ref={bodyRef}
              className="flex-1 p-4 bg-[#030712]/95 font-mono text-xs text-slate-200 overflow-y-auto space-y-3 selection:bg-[#00f0ff] selection:text-[#030712]"
            >
              {entries.map((entry) => (
                <div key={entry.id}>
                  {entry.type === 'user' ? (
                    <div className="text-slate-300 flex items-center gap-1.5">
                      <span className="text-[#00f0ff] font-bold">deepak@nexus:~$</span>
                      <span>{entry.command}</span>
                    </div>
                  ) : entry.type === 'error' ? (
                    <div className="text-[#ff0055] pl-4 border-l-2 border-[#ff0055]/50 whitespace-pre-wrap">
                      {entry.content}
                    </div>
                  ) : (
                    <div className="text-slate-400 pl-4 border-l-2 border-[#00f0ff]/30 my-1 whitespace-pre-wrap">
                      {entry.content}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Input Bar */}
            <div className="p-3 border-t border-[#00f0ff]/20 bg-[#080e1e] flex items-center gap-2 font-mono text-xs">
              <span className="text-[#00f0ff] font-bold">deepak@nexus:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCommand()}
                placeholder="Type 'help', 'stack', 'edu', 'certs'..."
                className="flex-1 bg-transparent text-slate-100 focus:outline-none caret-[#00f0ff]"
              />
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
