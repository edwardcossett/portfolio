"use client"

import React, { useState, useEffect } from 'react';
import { data } from '@/lib/data';
import Image from 'next/image';

const GlitchText = ({ children }) => {
  return <span className="relative">{children}</span>;
};

export default function Hero() {
  const [text, setText] = useState('');
  const full_text = data.personal_info.title;

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < full_text.length) {
        setText(full_text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [full_text]);

  const bootSequence = [
    "SYSTEM_CHECK: OK",
    "NETWORK_INTERFACE: ACTIVE",
    "AGENTIC_CORE: LOADED",
    "WORKBENCH_ENVIRONMENT: READY",
  ];

  const [bootLogs, setBootLogs] = useState<string[]>([]);
  useEffect(() => {
    bootSequence.forEach((msg, idx) => {
      setTimeout(() => {
        setBootLogs(prev => [...prev, msg]);
      }, idx * 500);
    });
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 border-b border-white/10 relative">
      <div className="absolute top-0 left-0 w-full p-2 bg-black/80 border-b border-white/10 font-mono text-xs text-zinc-500 flex justify-between items-center">
        <div className="flex space-x-2">
          <span>●</span><span>●</span><span>●</span>
        </div>
        <div>{`fs > /usr/bin/portfolio/workbench`}</div>
      </div>

      <div className="max-w-4xl w-full text-center space-y-8">
        <div className="mb-6">
          <div className="text-sm font-mono text-accent-cyan mb-2">
            SYSTEM_STATUS: READY
          </div>
          <h1 className="text-5xl md:text-7xl font-mono font-bold text-white tracking-tighter">
            <GlitchText>{text}{full_text.slice(full_text.length - 1)}</GlitchText>
          </h1>
        </div>

        <div className="max-w-xs mx-auto mb-8 p-2 border border-white/20 bg-surface/20 rounded-lg">
          <Image
            src="/assets/profile-pic.png"
            alt="Profile Picture"
            width={150}
            height={150}
            className="rounded border border-white/10 object-cover"
            priority
          />
        </div>

        <p className="text-zinc-300 text-lg font-mono leading-relaxed">
          {data.summary}
        </p>

        {bootLogs.length > 0 && (
          <div className="mt-4 p-2 border-t border-white/5 font-mono text-xs text-accent-cyan/70">
            {bootLogs.map((log, idx) => (
              <div key={idx}>{log}</div>
            ))}
          </div>
        )}

        <a
          href="#projects"
          className="group relative inline-block px-8 py-4 border border-accent-cyan text-accent-cyan font-mono transition-all duration-300 overflow-hidden mt-6"
        >
          <span className="relative z-10">INITIALIZE_WORKBENCH</span>
          <div className="absolute inset-0 bg-accent-cyan translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        </a>
      </div>
    </section>
  );
}
