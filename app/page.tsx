'use client';

import React, { useState } from 'react';
import ThreeBackground from '@/components/ThreeBackground';
import HeaderHUD from '@/components/HeaderHUD';
import Hero from '@/components/Hero';
import SkillMatrix from '@/components/SkillMatrix';
import HolodeckProjects from '@/components/HolodeckProjects';
import Footer from '@/components/Footer';
import AiConsoleModal from '@/components/AiConsoleModal';
import TerminalDeck from '@/components/TerminalDeck';
import ProjectModal from '@/components/ProjectModal';
import { ProjectSpec } from '@/lib/types';

export default function Home() {
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [activeSpecProject, setActiveSpecProject] = useState<ProjectSpec | null>(null);

  const handleTriggerAiFromTerminal = () => {
    setIsTerminalOpen(false);
    setIsAiModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 font-sans selection:bg-[#00f0ff] selection:text-[#030712] overflow-x-hidden">
      
      {/* 3D WebGL Starfield / Warp Canvas */}
      <ThreeBackground />

      {/* CRT Scanline Overlay Effect */}
      <div className="scanline-overlay fixed inset-0 z-40 pointer-events-none opacity-60"></div>

      {/* Telemetry HUD Header */}
      <HeaderHUD
        onToggleAiModal={() => setIsAiModalOpen(!isAiModalOpen)}
        onToggleTerminal={() => setIsTerminalOpen(!isTerminalOpen)}
      />

      {/* Main Sections */}
      <main className="relative z-10">
        <Hero
          onOpenAiModal={() => setIsAiModalOpen(true)}
          onOpenTerminal={() => setIsTerminalOpen(true)}
        />
        <SkillMatrix />
        <HolodeckProjects
          onOpenSpecModal={(project) => setActiveSpecProject(project)}
        />
      </main>

      {/* Footer & Contact */}
      <Footer />

      {/* Modals & Interactive Overlays */}
      <AiConsoleModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
      />

      <TerminalDeck
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onTriggerAi={handleTriggerAiFromTerminal}
      />

      <ProjectModal
        project={activeSpecProject}
        onClose={() => setActiveSpecProject(null)}
      />

    </div>
  );
}
