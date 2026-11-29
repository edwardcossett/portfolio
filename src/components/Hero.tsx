"use client"

import React, { useState, useEffect } from 'react';
import { data } from '@/lib/data';
import Image from 'next/image';

const GlitchText = ({ children }) => {
  return <span className="relative">{children}</span>;
};

export default function Hero() {
  const [text, setText] = useState('');
  const [bootStatus, setBootStatus] = useState('INITIALIZING');
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const full_text = data.personal_info.title;

  useEffect(() => {
    // Typing effect for title
    let i = 0;
    const timer = setInterval(() => {
      if (i <= full_text.length) {
        setText(full_text.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 30);

    // Boot sequence
    const bootSequence = [
      "SYSTEM_CHECK: OK",
      "NETWORK_INTERFACE: ACTIVE",
      "AGENTIC_CORE: LOADED",
      "WORKBENCH_ENVIRONMENT: READY",
      "AUTHENTICATING_USER: SUCCESS",
      "SESSION_INITIATED: 0x7F4D2",
    ];

    let bootIdx = 0;
    const bootTimer = setInterval(() => {
      if (bootIdx < bootSequence.length) {
        setBootLogs(prev => [...prev, bootSequence[bootIdx]]);
        bootIdx++;
      } else {
        setBootStatus('READY');
        clearInterval(bootTimer);

        // Start processing logs
        const processingSequence = [
          "DEPLOYING_AGENTIC_PROTOCOLS...",
          "CALIBRATING_AUTONOMOUS_WORKFLOWS...",
          "SYNCING_DATA_LAYERS...",
          "OPTIMIZING_RESOURCE_ALLOCATION...",
          "ESTABLISHING_SECURE_CHANNEL...",
          "WORKBENCH_CORE_ONLINE",
        ];

        let procIdx = 0;
        const procTimer = setInterval(() => {
          if (procIdx < processingSequence.length) {
            setBootLogs(prev => [...prev, `[PROC] ${processingSequence[procIdx]}`]);
            procIdx++;
          } else {
            setBootStatus('OPERATIONAL');
            clearInterval(procTimer);
          }
        }, 1200);
      }
    }, 600);

    return () => {
      clearInterval(timer);
      clearInterval(bootTimer);
    };
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 border-b border-white/10 relative overflow-hidden">
      {/* Decorative Terminal Header */}
      <div className="absolute top-0 left-0 w-full p-2 bg-black/80 border-b border-white/10 font-mono text-xs flex justify-between items-center">
        <div className="flex space-x-2">
          <span className="text-red-500">●</span>
          <span className="text-yellow-500">●</span>
          <span className="text-green-500">●</span>
        </div>
        <div className="text-zinc-400">
          fs > /usr/bin/portfolio/workbench
        </div>
        <div className="flex space-x-2">
          <span className="text-zinc-500">_</span>
          <span className="text-zinc-500">_</span>
          <span className="text-zinc-500">_</span>
        </div>
      </div>

      <div className="max-w-4xl w-full text-center space-y-8 relative z-10">
        <div className="space-y-2">
          <div className="flex items-center justify-center space-x-2 text-sm font-mono text-accent-cyan mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan"></span>
            </span>
            <span className="tracking-widest">SYSTEM_STATUS: <span className="animate-pulse">{bootStatus}</span></span>
          </div>

          <h1 className="text-4xl md:text-7xl font-mono font-bold text-white tracking-tighter">
            <GlitchText>{text}</GlitchText>
          </h1>
        </div>

        <div className="max-w-xs mx-auto mb-8 p-2 border border-white/20 bg-surface/20 backdrop-blur-sm rounded-lg relative group">
          <div className="absolute -top-2 -right-2 px-2 py-1 bg-accent-cyan text-black font-mono text-[10px] z-20">USER_AUTH: VERIFIED</div>
          <Image
            src="/assets/profile-pic.png"
            alt="Profile Picture"
            width={150}
            height={150}
            className="rounded border border-white/10 group-hover:border-accent-cyan/50 transition-colors"
          />
        </div>

          {/* Terminal Window Header */}
          <div className="bg-zinc-900 px-4 py-1 border-b border-white/10 flex justify-between items-center">
            <div className="flex items-center space-x-2 text-xs font-mono text-accent-emerald uppercase tracking-widest">
              <span className="text-zinc-400">|</span>
              <span>Summary.log</span>
            </div>
            <div className="flex space-x-1.5">
              <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
              <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
              <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
            </div>
          </div>

          <div className="p-6">
            <p className="text-zinc-300 text-lg leading-relaxed font-mono">
              {data.summary}
            </p>
            {bootLogs.length > 0 && (
              <div className="mt-4 pt-4 border-t border-white/5 font-mono text-xs text-accent-cyan/70">
                {bootLogs.map((log, index) => (
                  <div key={index} className="mb-1">
                    <span className="text-zinc-500">[{new Date().toLocaleTimeString()}]</span> {log}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="pt-8">
          <a
            href="#projects"
            className="group relative inline-block px-8 py-4 border border-accent-cyan text-accent-cyan font-mono transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">INITIALIZE_WORKBENCH_</span>
            <div className="absolute inset-0 bg-accent-cyan translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <div className="absolute inset-0 bg-white/10 group-hover:bg-transparent" />
          </a>
        </div>
      </div>

      {/* Bottom scanline-like effect for the section */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-cyan to-transparent opacity-50" />
    </section>
  );
}
"