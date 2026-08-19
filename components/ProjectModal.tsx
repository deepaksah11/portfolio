'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Cpu, CheckCircle2 } from 'lucide-react';
import { ProjectSpec } from '@/lib/types';
import { soundEngine } from '@/lib/audio';

interface ProjectModalProps {
  project: ProjectSpec | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#030712]/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="cyber-card max-w-xl w-full p-6 rounded-lg space-y-4 border border-[#00f0ff] shadow-glow-cyan relative"
          >
            <motion.button
              whileHover={{ scale: 1.15, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                soundEngine.play('click');
                onClose();
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-[#ff0055] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </motion.button>

            <div className="font-mono text-xs text-[#00f0ff] flex items-center gap-1.5">
              <Cpu className="w-4 h-4" /> // TECHNICAL ARCHITECTURE SPECIFICATION
            </div>

            <h3 className="font-orbitron font-bold text-2xl text-white">
              {project.title}
            </h3>

            <div className="space-y-3 font-mono text-xs text-slate-300">
              <div className="p-3 bg-[#080e1e] border border-slate-800 rounded">
                <span className="text-slate-500">PRIMARY STACK: </span>
                <span className="text-[#00ffaa] font-semibold">{project.techStack}</span>
              </div>

              <div className="p-3 bg-[#080e1e] border border-slate-800 rounded space-y-2">
                <span className="text-slate-500">DEEP ARCHITECTURE SUMMARY:</span>
                <p className="text-slate-200 font-sans text-sm leading-relaxed">
                  {project.specDetails}
                </p>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <div className="text-[#00f0ff] font-bold text-[11px]">KEY ENGINEERING HIGHLIGHTS:</div>
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-300 font-sans">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00ffaa] shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-slate-700 bg-slate-900 text-white font-mono text-xs rounded hover:border-[#00f0ff] transition flex items-center gap-1.5"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  <span>View Repository</span>
                </a>
              ) : (
                <div></div>
              )}

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  soundEngine.play('click');
                  onClose();
                }}
                className="px-4 py-2 border border-[#00f0ff] text-[#00f0ff] font-mono text-xs rounded hover:bg-[#00f0ff] hover:text-[#030712] transition cursor-pointer font-bold"
              >
                ACKNOWLEDGE & CLOSE
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
