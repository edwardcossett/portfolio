"use client"

import React from 'react';

export default function GlitchText({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <span className={className}>
      {children}
      <span className="block animate-pulse text-accent-cyan">_</span>
    </span>
  );
}
