'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Network, ShieldCheck, TrendingUp, Sparkles, ExternalLink, Wand2, Loader2, Image as ImageIcon, ArrowRightLeft, UserCheck } from 'lucide-react';
import { ProjectSpec } from '@/lib/types';
import { PROJECTS } from '@/lib/portfolioData';
import { soundEngine } from '@/lib/audio';
import { formatINR } from '@/lib/format';

interface HolodeckProjectsProps {
  onOpenSpecModal: (project: ProjectSpec) => void;
}

export default function HolodeckProjects({ onOpenSpecModal }: HolodeckProjectsProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Sandbox 1: Zuno Bank Simulation State
  const [bankBalance, setBankBalance] = useState<number>(45000);
  const [transferAmount, setTransferAmount] = useState<string>('2500');
  const [transferStatus, setTransferStatus] = useState<string>('SERVICES ONLINE // API GATEWAY ROUTED');
  const [transactionLog, setTransactionLog] = useState<string[]>([
    'INIT: AuthMicroservice issued JWT session.',
    'LEDGER: Account #40921 created with balance INR 45,000.',
  ]);

  // Sandbox 2: Hospital Management RBAC Simulation State
  const [selectedRole, setSelectedRole] = useState<'ADMIN' | 'DOCTOR' | 'PATIENT'>('DOCTOR');

  // Sandbox 3: Zerodha Stock Trading Simulation State
  const [portfolioValue, setPortfolioValue] = useState<number>(128500);
  const [stockPrice] = useState<number>(2450);
  const [sharesHeld, setSharesHeld] = useState<number>(10);
  const [tradeMessage, setTradeMessage] = useState<string>('Ready for market orders via Express API.');

  // Sandbox 4: AI Symptom & Blueprint Generator State
  const [blueprintPrompt, setBlueprintPrompt] = useState<string>(
    'Spring Boot microservices architecture for banking with API Gateway, JWT authentication, and MySQL database clusters'
  );
  const [blueprintImg, setBlueprintImg] = useState<string | null>(null);
  const [isGeneratingBp, setIsGeneratingBp] = useState<boolean>(false);
  const [bpStatusText, setBpStatusText] = useState<string | null>(null);

  // Bank Fund Transfer Simulation Handler
  const handleExecuteTransfer = () => {
    const amt = parseFloat(transferAmount);
    if (isNaN(amt) || amt <= 0) return;
    if (amt > bankBalance) {
      soundEngine.play('error');
      setTransferStatus('[TRANSACTION FAILED]: Insufficient account funds.');
      return;
    }

    soundEngine.play('click');
    setBankBalance((prev) => prev - amt);
    setTransferStatus(`[SUCCESS]: Transferred INR ${formatINR(amt)} via TransactionMicroservice.`);
    setTransactionLog((prev) => [
      `TXN_${Math.floor(Math.random() * 90000 + 10000)}: -INR ${formatINR(amt)} -> ACCT#9821 (Gateway latency: 4ms)`,
      ...prev.slice(0, 3),
    ]);
  };

  // Zerodha Buy/Sell Stock Simulation Handlers
  const handleBuyStock = () => {
    soundEngine.play('click');
    setSharesHeld((prev) => prev + 1);
    setPortfolioValue((prev) => prev + stockPrice);
    setTradeMessage(`[ORDER EXECUTED]: BOUGHT 1 share of RELIANCE @ INR ${formatINR(stockPrice)}`);
  };

  const handleSellStock = () => {
    if (sharesHeld <= 0) {
      soundEngine.play('error');
      setTradeMessage('[ORDER REJECTED]: No shares available in portfolio.');
      return;
    }
    soundEngine.play('click');
    setSharesHeld((prev) => prev - 1);
    setPortfolioValue((prev) => prev - stockPrice);
    setTradeMessage(`[ORDER EXECUTED]: SOLD 1 share of RELIANCE @ INR ${formatINR(stockPrice)}`);
  };

  // Imagen Blueprint Generator Handler
  const handleGenerateBlueprint = async () => {
    soundEngine.play('click');
    setIsGeneratingBp(true);
    setBpStatusText('SYNTHESIZING HOLOGRAPHIC ARCHITECTURE BLUEPRINT VIA IMAGEN 4.0...');

    try {
      const res = await fetch('/api/gemini/imagen', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: blueprintPrompt }),
      });

      const data = await res.json();
      if (data.imageUrl) {
        setBlueprintImg(data.imageUrl);
        soundEngine.play('synth');
      } else {
        throw new Error(data.error || 'Failed to generate image');
      }
    } catch (err) {
      console.error(err);
      setBpStatusText(err instanceof Error ? err.message : 'Synthesis Error');
    } finally {
      setIsGeneratingBp(false);
    }
  };

  return (
    <section id="projects" className="py-20 px-4 md:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-[#00f0ff]/20 pb-4"
      >
        <div>
          <div className="font-mono text-xs text-[#7000ff] mb-1 flex items-center gap-2">
            <span className="w-2 h-2 bg-[#7000ff] rounded-full animate-ping"></span>
            DEPLOYED CODEBASES // MODULE 02
          </div>
          <h2 className="text-3xl md:text-5xl font-orbitron font-extrabold text-white">
            HOLODECK <span className="text-[#7000ff] glow-text-neon">PROJECT VAULT</span>
          </h2>
        </div>
        <p className="font-mono text-xs text-slate-400 mt-2 md:mt-0 max-w-md">
          Live, interactive sandbox micro-simulators showcasing Spring Boot microservices, security authentication, and full-stack trading architectures.
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* PROJECT 1: ZUNO BANK MICROSERVICES */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          whileHover={{ y: -5 }}
          className="cyber-card rounded-lg flex flex-col justify-between group"
        >
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-start">
              <span className="px-2 py-0.5 border border-[#00f0ff]/40 bg-[#00f0ff]/10 text-[#00f0ff] font-mono text-[10px] rounded">
                SPRING BOOT // MICROSERVICES
              </span>
              <Network className="w-5 h-5 text-[#00f0ff]" />
            </div>

            <h3 className="text-xl font-orbitron font-bold text-white group-hover:text-[#00f0ff] transition">
              Banking Management System
            </h3>

            <p className="text-slate-300 font-sans text-xs leading-relaxed">
              Scalable banking platform utilizing independent Spring Boot microservices for Authentication (JWT), Accounts, and Transactions via an API Gateway.
            </p>

            {/* Embedded Live Banking Simulator */}
            <div className="border border-[#00f0ff]/30 rounded bg-[#030712] p-3 font-mono text-[11px] space-y-2">
              <div className="flex justify-between text-slate-400 text-[10px]">
                <span>ACCOUNT #40921 // JWT VERIFIED</span>
                <span className="text-[#00ffaa]" suppressHydrationWarning>
                  INR {isMounted ? formatINR(bankBalance) : '45,000'}
                </span>
              </div>

              <div className="flex gap-2">
                <input
                  type="number"
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  placeholder="Amount"
                  className="flex-1 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200 text-xs focus:outline-none focus:border-[#00f0ff]"
                />
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleExecuteTransfer}
                  className="px-2.5 py-1 bg-[#00f0ff]/20 border border-[#00f0ff]/40 text-[#00f0ff] text-[10px] rounded hover:bg-[#00f0ff] hover:text-[#030712] font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  <ArrowRightLeft className="w-3 h-3" /> TRANSFER
                </motion.button>
              </div>

              <div className="bg-slate-950 p-2 rounded border border-slate-800 text-[9px] text-slate-400 space-y-0.5 overflow-hidden">
                <div className="text-[#00f0ff] truncate font-bold">{transferStatus}</div>
                {transactionLog.slice(0, 2).map((log, idx) => (
                  <div key={idx} className="truncate text-slate-500">• {log}</div>
                ))}
              </div>
            </div>

          </div>

          <div className="px-6 py-4 border-t border-slate-800/80 bg-[#080e1e]/40 flex items-center justify-between font-mono text-xs">
            <a
              href="https://github.com/deepaksah11/zuno-bank"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white flex items-center gap-1.5 transition"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              <span>Repository</span>
            </a>
            <button
              onClick={() => {
                soundEngine.play('click');
                onOpenSpecModal(PROJECTS[0]);
              }}
              className="text-[#00f0ff] hover:underline flex items-center gap-1 cursor-pointer"
            >
              SPEC <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </motion.div>

        {/* PROJECT 2: HOSPITAL MANAGEMENT SYSTEM */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ y: -5 }}
          className="cyber-card rounded-lg flex flex-col justify-between group"
        >
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-start">
              <span className="px-2 py-0.5 border border-[#7000ff]/40 bg-[#7000ff]/10 text-[#7000ff] font-mono text-[10px] rounded">
                SPRING DATA JPA // SECURITY
              </span>
              <ShieldCheck className="w-5 h-5 text-[#7000ff]" />
            </div>

            <h3 className="text-xl font-orbitron font-bold text-white group-hover:text-[#7000ff] transition">
              Hospital Management System
            </h3>

            <p className="text-slate-300 font-sans text-xs leading-relaxed">
              Layered architecture system with Spring Data JPA and MySQL. Features Spring Security with Google OAuth2 login and strict Role-Based Access Control.
            </p>

            {/* Embedded Live RBAC Simulator */}
            <div className="border border-[#7000ff]/30 rounded bg-[#030712] p-3 font-mono text-[11px] space-y-2">
              <div className="flex justify-between text-slate-400 text-[10px]">
                <span>RBAC AUTHENTICATION SIMULATOR</span>
                <span className="text-[#7000ff]">{selectedRole}</span>
              </div>

              <div className="grid grid-cols-3 gap-1">
                {(['ADMIN', 'DOCTOR', 'PATIENT'] as const).map((role) => (
                  <button
                    key={role}
                    onClick={() => {
                      soundEngine.play('click');
                      setSelectedRole(role);
                    }}
                    className={`py-1 text-[10px] rounded border transition cursor-pointer font-bold ${
                      selectedRole === role
                        ? 'border-[#7000ff] bg-[#7000ff]/20 text-white'
                        : 'border-slate-800 bg-slate-900 text-slate-400'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>

              <div className="bg-slate-950 p-2 rounded border border-slate-800 text-[9px] text-slate-300 space-y-1">
                <div className="text-[#00ffaa] flex items-center gap-1 font-bold">
                  <UserCheck className="w-3 h-3" /> PERMITTED ENDPOINTS:
                </div>
                <div className="text-slate-400">
                  {selectedRole === 'ADMIN'
                    ? 'GET/POST /api/admin/**, /api/staff/**, /api/reports/** [FULL ACCESS]'
                    : selectedRole === 'DOCTOR'
                    ? 'GET/PUT /api/appointments/**, /api/prescriptions/** [WRITE/READ]'
                    : 'GET /api/my-records, POST /api/book-appointment [READ-ONLY]'}
                </div>
              </div>
            </div>

          </div>

          <div className="px-6 py-4 border-t border-slate-800/80 bg-[#080e1e]/40 flex items-center justify-between font-mono text-xs">
            <a
              href="https://github.com/deepaksah11/-hospital_management_system"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white flex items-center gap-1.5 transition"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              <span>Repository</span>
            </a>
            <button
              onClick={() => {
                soundEngine.play('click');
                onOpenSpecModal(PROJECTS[1]);
              }}
              className="text-[#7000ff] hover:underline flex items-center gap-1 cursor-pointer"
            >
              SPEC <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </motion.div>

        {/* PROJECT 3: ZERODHA TRADING APP */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          whileHover={{ y: -5 }}
          className="cyber-card rounded-lg flex flex-col justify-between group"
        >
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-start">
              <span className="px-2 py-0.5 border border-[#00ffaa]/40 bg-[#00ffaa]/10 text-[#00ffaa] font-mono text-[10px] rounded">
                MERN STACK // TRADING
              </span>
              <TrendingUp className="w-5 h-5 text-[#00ffaa]" />
            </div>

            <h3 className="text-xl font-orbitron font-bold text-white group-hover:text-[#00ffaa] transition">
              Zerodha – Stock Trading App
            </h3>

            <p className="text-slate-300 font-sans text-xs leading-relaxed">
              Full-stack stock brokerage app with React, Node.js, Express, MongoDB, and Passport.js (JWT). Simulates live portfolio and stock orders.
            </p>

            {/* Embedded Live Stock Trading Simulator */}
            <div className="border border-[#00ffaa]/30 rounded bg-[#030712] p-3 font-mono text-[11px] space-y-2">
              <div className="flex justify-between text-slate-400 text-[10px]">
                <span>PORTFOLIO VALUATION</span>
                <span className="text-[#00ffaa] font-bold" suppressHydrationWarning>
                  INR {isMounted ? formatINR(portfolioValue) : '1,28,500'}
                </span>
              </div>

              <div className="flex justify-between items-center bg-slate-950 p-1.5 rounded border border-slate-800 text-[10px]">
                <span suppressHydrationWarning>RELIANCE: <strong className="text-white">INR {formatINR(stockPrice)}</strong></span>
                <span className="text-slate-400">HOLDINGS: {sharesHeld} QTY</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleBuyStock}
                  className="py-1.5 bg-[#00ffaa]/20 border border-[#00ffaa]/50 text-[#00ffaa] text-[10px] rounded hover:bg-[#00ffaa] hover:text-[#030712] font-bold transition cursor-pointer"
                >
                  + BUY 1 SHARE
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSellStock}
                  className="py-1.5 bg-[#ff0055]/20 border border-[#ff0055]/50 text-[#ff0055] text-[10px] rounded hover:bg-[#ff0055] hover:text-white font-bold transition cursor-pointer"
                >
                  - SELL 1 SHARE
                </motion.button>
              </div>

              <div className="text-[9px] text-slate-500 truncate">{tradeMessage}</div>
            </div>

          </div>

          <div className="px-6 py-4 border-t border-slate-800/80 bg-[#080e1e]/40 flex items-center justify-between font-mono text-xs">
            <a
              href="https://github.com/deepaksah11/zerodha-clone"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white flex items-center gap-1.5 transition"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              <span>Repository</span>
            </a>
            <button
              onClick={() => {
                soundEngine.play('click');
                onOpenSpecModal(PROJECTS[2]);
              }}
              className="text-[#00ffaa] hover:underline flex items-center gap-1 cursor-pointer"
            >
              SPEC <ExternalLink className="w-3 h-3" />
            </button>
          </div>
        </motion.div>

        {/* PROJECT 4: GEMINI 4.0 BLUEPRINT & ARCHITECTURE GENERATOR */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          whileHover={{ y: -4 }}
          className="cyber-card rounded-lg flex flex-col justify-between group md:col-span-2 lg:col-span-3 border-[#00ffaa]/40 shadow-[0_0_20px_rgba(0,255,170,0.1)]"
        >
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-start">
              <span className="px-2.5 py-1 border border-[#00ffaa]/50 bg-[#00ffaa]/10 text-[#00ffaa] font-mono text-xs rounded flex items-center gap-1.5 font-bold">
                <Sparkles className="w-3.5 h-3.5" /> GEMINI 4.0 IMAGEN // SYSTEM ARCHITECTURE GENERATOR
              </span>
              <span className="text-xs font-mono text-slate-400">Vultr Hackathon Top 50 AI Engine</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              {/* Controls */}
              <div className="lg:col-span-6 space-y-3">
                <h3 className="text-xl font-orbitron font-bold text-white">
                  GENESIS // Architecture Diagram Synthesizer
                </h3>
                <p className="text-slate-300 font-sans text-xs leading-relaxed">
                  Synthesize real-time futuristic system architecture diagrams and Spring Boot microservice topology schematics powered by Google Imagen 4.0.
                </p>

                <div className="space-y-2 pt-2 font-mono text-xs">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={blueprintPrompt}
                      onChange={(e) => setBlueprintPrompt(e.target.value)}
                      placeholder="Enter system blueprint prompt..."
                      className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:outline-none focus:border-[#00ffaa] text-xs"
                    />
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={handleGenerateBlueprint}
                      disabled={isGeneratingBp}
                      className="px-4 py-2 bg-[#00ffaa]/20 border border-[#00ffaa]/50 text-[#00ffaa] hover:bg-[#00ffaa] hover:text-[#030712] rounded font-mono font-bold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-50"
                    >
                      {isGeneratingBp ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> GENERATING...
                        </>
                      ) : (
                        <>
                          <Wand2 className="w-4 h-4" /> GENERATE
                        </>
                      )}
                    </motion.button>
                  </div>

                  {/* Preset Shortcuts */}
                  <div className="flex flex-wrap gap-1.5 text-[10px] text-slate-400 pt-1">
                    <span>PRESETS:</span>
                    <button
                      onClick={() => {
                        soundEngine.play('click');
                        setBlueprintPrompt('Spring Boot microservices architecture with API Gateway, JWT security, and MySQL clusters');
                      }}
                      className="text-[#00f0ff] hover:underline cursor-pointer"
                    >
                      #SpringBootMicroservices
                    </button>{' '}
                    |
                    <button
                      onClick={() => {
                        soundEngine.play('click');
                        setBlueprintPrompt('Hospital management system entity relational diagram with doctor and patient nodes');
                      }}
                      className="text-[#7000ff] hover:underline cursor-pointer"
                    >
                      #HospitalJPA
                    </button>{' '}
                    |
                    <button
                      onClick={() => {
                        soundEngine.play('click');
                        setBlueprintPrompt('Full stack MERN trading platform architecture diagram with real-time stock websockets');
                      }}
                      className="text-[#00ffaa] hover:underline cursor-pointer"
                    >
                      #ZerodhaMERN
                    </button>
                  </div>
                </div>
              </div>

              {/* Live Preview Display */}
              <div className="lg:col-span-6 flex justify-center">
                <div className="w-full h-56 sm:h-64 rounded border border-[#00ffaa]/30 bg-slate-950/90 relative overflow-hidden flex items-center justify-center p-2">
                  {isGeneratingBp ? (
                    <div className="text-center font-mono text-xs text-[#00ffaa] space-y-2">
                      <Loader2 className="w-8 h-8 animate-spin mx-auto text-[#00ffaa]" />
                      <div className="animate-pulse">{bpStatusText}</div>
                    </div>
                  ) : blueprintImg ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={blueprintImg}
                      alt="Generated AI Architecture Blueprint"
                      className="w-full h-full object-contain rounded border border-[#00ffaa]/40 shadow-glow-cyan"
                    />
                  ) : (
                    <div className="text-center font-mono text-xs text-slate-500 space-y-2">
                      <ImageIcon className="w-8 h-8 text-[#00ffaa]/40 mx-auto animate-pulse" />
                      <div>ENTER PROMPT & CLICK GENERATE TO SYNTHESIZE BLUEPRINT</div>
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>
        </motion.div>

      </div>

    </section>
  );
}
