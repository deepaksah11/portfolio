'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Search, Volume2, Send, Globe, Loader2 } from 'lucide-react';
import { AiChatMessage } from '@/lib/types';
import { soundEngine } from '@/lib/audio';

interface AiConsoleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AiConsoleModal({ isOpen, onClose }: AiConsoleModalProps) {
  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Greetings. I am Deepak Sah\'s Neural Intelligence Agent powered by Gemini AI. Ask me about Deepak\'s Spring Boot microservices, Java architecture, DSA proficiency, or recruiter questions.',
      timestamp: 'ONLINE',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [enableGrounding, setEnableGrounding] = useState(false);
  const [enableTts, setEnableTts] = useState(true);
  const [voiceName, setVoiceName] = useState('Zephyr');
  const [isLoading, setIsLoading] = useState(false);

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSpeak = async (textToSpeak: string) => {
    if (!enableTts) return;

    try {
      const res = await fetch('/api/gemini/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToSpeak, voiceName }),
      });

      const data = await res.json();
      if (data.available && data.audioData) {
        const rawBytes = atob(data.audioData);
        const pcm16 = new Int16Array(rawBytes.length / 2);
        for (let i = 0; i < pcm16.length; i++) {
          pcm16[i] = (rawBytes.charCodeAt(i * 2) & 0xff) | (rawBytes.charCodeAt(i * 2 + 1) << 8);
        }

        const buffer = new ArrayBuffer(44 + pcm16.length * 2);
        const view = new DataView(buffer);
        const writeString = (offset: number, string: string) => {
          for (let i = 0; i < string.length; i++) {
            view.setUint8(offset + i, string.charCodeAt(i));
          }
        };

        writeString(0, 'RIFF');
        view.setUint32(4, 36 + pcm16.length * 2, true);
        writeString(8, 'WAVE');
        writeString(12, 'fmt ');
        view.setUint32(16, 16, true);
        view.setUint16(20, 1, true);
        view.setUint16(22, 1, true);
        view.setUint32(24, 24000, true);
        view.setUint32(28, 24000 * 2, true);
        view.setUint16(32, 2, true);
        view.setUint16(34, 16, true);
        writeString(36, 'data');
        view.setUint32(40, pcm16.length * 2, true);

        for (let i = 0; i < pcm16.length; i++) {
          view.setInt16(44 + i * 2, pcm16[i], true);
        }

        const blob = new Blob([view], { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(blob);
        const audio = new Audio(audioUrl);
        audio.play();
      } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(textToSpeak.substring(0, 200));
        utterance.rate = 1.05;
        window.speechSynthesis.speak(utterance);
      }
    } catch {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(textToSpeak.substring(0, 200));
        window.speechSynthesis.speak(utterance);
      }
    }
  };

  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = customPrompt || inputText.trim();
    if (!textToSend || isLoading) return;

    soundEngine.play('click');
    const userMsg: AiChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: 'SENT',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: textToSend, enableGrounding }),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      const aiMsg: AiChatMessage = {
        id: Math.random().toString(),
        sender: 'ai',
        text: data.text || '[DEEPAK-AI]: No response received.',
        groundingSources: data.groundingSources,
        timestamp: 'RECEIVED',
      };

      setMessages((prev) => [...prev, aiMsg]);
      soundEngine.play('synth');

      if (enableTts && aiMsg.text) {
        handleSpeak(aiMsg.text);
      }
    } catch (err) {
      console.error(err);
      const errMsg: AiChatMessage = {
        id: Math.random().toString(),
        sender: 'error',
        text: `[SYSTEM ERROR]: Neural transmission error: ${err instanceof Error ? err.message : 'Unknown error'}`,
        timestamp: 'ERROR',
      };
      setMessages((prev) => [...prev, errMsg]);
      soundEngine.play('error');
    } finally {
      setIsLoading(false);
    }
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
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="cyber-card max-w-2xl w-full p-4 sm:p-6 rounded-lg space-y-4 border border-[#00ffaa] shadow-[0_0_30px_rgba(0,255,170,0.25)] relative flex flex-col max-h-[90vh]"
          >
            
            {/* Panel Header */}
            <div className="flex items-center justify-between border-b border-[#00ffaa]/30 pb-3">
              <div className="flex items-center space-x-2 font-mono text-xs">
                <Sparkles className="w-4 h-4 text-[#00ffaa] animate-pulse" />
                <span className="font-orbitron font-bold text-white text-base">DEEPAK-AI // NEURAL INTELLIGENCE</span>
                <span className="px-2 py-0.5 bg-[#00ffaa]/20 text-[#00ffaa] border border-[#00ffaa]/40 rounded text-[10px]">
                  gemini-flash
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.15, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  soundEngine.play('click');
                  onClose();
                }}
                className="text-slate-400 hover:text-[#ff0055] p-1 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#080e1e]/80 p-2.5 rounded border border-slate-800 font-mono text-[11px]">
              <label className="flex items-center space-x-2 text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={enableGrounding}
                  onChange={(e) => setEnableGrounding(e.target.checked)}
                  className="accent-[#00ffaa] rounded cursor-pointer"
                />
                <span className="flex items-center gap-1 text-[#00f0ff]">
                  <Search className="w-3.5 h-3.5" /> Google Search Grounding
                </span>
              </label>

              <div className="flex items-center space-x-3">
                <label className="flex items-center space-x-1.5 text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enableTts}
                    onChange={(e) => setEnableTts(e.target.checked)}
                    className="accent-[#00ffaa] rounded cursor-pointer"
                  />
                  <span className="flex items-center gap-1 text-[#00ffaa]">
                    <Volume2 className="w-3.5 h-3.5" /> TTS Voice
                  </span>
                </label>

                <select
                  value={voiceName}
                  onChange={(e) => setVoiceName(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-slate-200 rounded px-1.5 py-0.5 text-[10px] focus:outline-none focus:border-[#00ffaa]"
                >
                  <option value="Zephyr">Zephyr (Bright)</option>
                  <option value="Puck">Puck (Upbeat)</option>
                  <option value="Kore">Kore (Firm)</option>
                  <option value="Fenrir">Fenrir (Excitable)</option>
                </select>
              </div>
            </div>

            {/* Preset Shortcuts */}
            <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
              <span className="text-slate-400 py-1">PRESETS:</span>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSendMessage("Summarize Deepak Sah's Java, Spring Boot and backend skills.")}
                className="px-2 py-1 bg-[#080e1e] border border-[#00f0ff]/30 text-[#00f0ff] hover:bg-[#00f0ff]/20 rounded transition cursor-pointer"
              >
                ⚡ Skills & Spring Boot
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSendMessage('Why should we hire Deepak for a Java Backend / Full-Stack Developer role?')}
                className="px-2 py-1 bg-[#080e1e] border border-[#7000ff]/30 text-[#7000ff] hover:bg-[#7000ff]/20 rounded transition cursor-pointer"
              >
                💼 Why Hire Deepak?
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSendMessage('Explain the architecture of Deepak\'s Banking Microservices project.')}
                className="px-2 py-1 bg-[#080e1e] border border-[#ff0055]/30 text-[#ff0055] hover:bg-[#ff0055]/20 rounded transition cursor-pointer"
              >
                🏦 Banking Microservices
              </motion.button>
            </div>

            {/* Chat History Box */}
            <div className="flex-1 overflow-y-auto bg-slate-950/90 border border-slate-800 rounded p-4 font-mono text-xs text-slate-200 space-y-3 min-h-[220px] max-h-[340px]">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-1.5"
                >
                  {msg.sender === 'user' ? (
                    <div className="text-[#00f0ff] border-l-2 border-[#00f0ff] pl-2.5 py-1 text-right sm:text-left bg-[#00f0ff]/5 rounded-r">
                      <span className="font-bold">[USER]:</span> {msg.text}
                    </div>
                  ) : msg.sender === 'ai' ? (
                    <div className="text-[#00ffaa]/90 border-l-2 border-[#00ffaa] pl-2.5 py-1 bg-[#00ffaa]/5 rounded-r whitespace-pre-line">
                      <span className="font-bold text-[#00ffaa]">[DEEPAK-AI]:</span> {msg.text}

                      {/* Grounded Web Sources */}
                      {msg.groundingSources && msg.groundingSources.length > 0 && (
                        <div className="mt-2 pt-2 border-t border-[#00ffaa]/20 text-[10px] space-y-1">
                          <div className="text-[#00f0ff] font-bold flex items-center gap-1">
                            <Globe className="w-3 h-3" /> GROUNDED SOURCES:
                          </div>
                          <div className="flex flex-wrap gap-2 text-slate-300">
                            {msg.groundingSources.map((src, i) => (
                              <a
                                key={i}
                                href={src.uri}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline hover:text-[#00f0ff] truncate max-w-[220px] inline-block"
                              >
                                • {src.title || src.uri}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-[#ff0055] border-l-2 border-[#ff0055] pl-2.5 py-1 bg-[#ff0055]/5">
                      {msg.text}
                    </div>
                  )}
                </motion.div>
              ))}

              {isLoading && (
                <div className="text-[#00ffaa] border-l-2 border-[#00ffaa] pl-2.5 py-1 flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span className="animate-pulse">PROCESSING NEURAL VECTORS...</span>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Input Bar */}
            <div className="flex items-center gap-2 font-mono text-xs pt-1">
              <input
                ref={inputRef}
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask anything about Deepak's projects, Spring Boot, or stack..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-2.5 text-slate-100 focus:outline-none focus:border-[#00ffaa]"
              />
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSendMessage()}
                disabled={isLoading || !inputText.trim()}
                className="px-4 py-2.5 bg-[#00ffaa]/20 border border-[#00ffaa]/50 text-[#00ffaa] hover:bg-[#00ffaa] hover:text-[#030712] rounded font-bold transition flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:opacity-40"
              >
                <Send className="w-4 h-4" /> TRANSMIT
              </motion.button>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
