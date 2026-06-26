'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function NeuralPitch() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  const headingText = "Armory AI orchestrates autonomous, self-healing agent workflows across your legacy database stacks, LLMs, API fabrics, and toolboxes with zero runtime latency.";
  const words = headingText.split(' ');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsIntersecting(true);
          }
        });
      },
      { threshold: 0.3 } // Triggers when 30% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      id="neural-pitch"
      ref={sectionRef}
      aria-labelledby="pitch-heading"
      className="py-24 bg-bg text-text-primary border-t border-text-muted/10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center relative z-10">
        
        {/* Top Row: 4 AI Model SVG Icons */}
        <div className="flex items-center justify-center gap-12 md:gap-16 mb-12 opacity-50" aria-hidden="true">
          {/* Llama-style SVG */}
          <svg className="w-10 h-10 hover:text-accent transition-colors duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 10h.01M15 10h.01M9 15c.667-1 1.333-1 2-1h2c.667 0 1.333 0 2 1" />
          </svg>
          {/* Claude-style SVG */}
          <svg className="w-10 h-10 hover:text-accent transition-colors duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M3 12h18M5.5 5.5l13 13M18.5 5.5l-13 13" />
          </svg>
          {/* GPT-style SVG */}
          <svg className="w-10 h-10 hover:text-accent transition-colors duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15M12 4.5v15M8 8l8 8M16 8l-8 8" />
          </svg>
          {/* Gemini-style SVG */}
          <svg className="w-10 h-10 hover:text-accent transition-colors duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" />
          </svg>
        </div>

        {/* Large Editorial Paragraph Text with word-by-word reveal */}
        <h2 
          id="pitch-heading" 
          className="font-heading font-medium tracking-tight leading-snug text-center mb-6 max-w-4xl"
          style={{ fontSize: 'clamp(26px, 4vw, 44px)' }}
        >
          {words.map((word, index) => (
            <span
              key={index}
              className={`word-span ${isIntersecting ? 'visible' : ''}`}
              style={{ transitionDelay: `${index * 30}ms` }}
            >
              {word}{' '}
            </span>
          ))}
        </h2>

        {/* Supporting Body Text */}
        <p className="font-body text-text-muted/70 text-sm md:text-base max-w-2xl mb-16 leading-relaxed">
          Legacy automation architectures rely on hard-coded cron jobs and fragile REST calls. Armory AI bridges the gap with a stateful event-driven micro-kernel designed for heavy enterprise orchestration and high security.
        </p>

        {/* Bottom Row: 4 Isometric Icons (designed via responsive inline SVGs) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 w-full max-w-4xl mt-4 opacity-75" aria-hidden="true">
          {/* Isometric Database */}
          <div className="flex flex-col items-center gap-3">
            <svg className="w-12 h-12 text-accent" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M24 6 L40 14 L24 22 L8 14 Z" />
              <path d="M8 14 V24 L24 32 L40 24 V14" />
              <path d="M8 24 V34 L24 42 L40 34 V24" />
              <path d="M24 22 V32" strokeDasharray="2 2" />
            </svg>
            <span className="font-heading text-[10px] tracking-wider uppercase text-text-muted/60">Data Store</span>
          </div>

          {/* Isometric Pipeline */}
          <div className="flex flex-col items-center gap-3">
            <svg className="w-12 h-12 text-accent" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 12 L36 12 L36 36 L12 36 Z" />
              <path d="M6 6 L18 18 M30 18 L42 6 M18 30 L6 42 M30 30 L42 42" strokeDasharray="3 3" />
              <circle cx="24" cy="24" r="6" />
            </svg>
            <span className="font-heading text-[10px] tracking-wider uppercase text-text-muted/60">Logic Mesh</span>
          </div>

          {/* Isometric Gateway */}
          <div className="flex flex-col items-center gap-3">
            <svg className="w-12 h-12 text-accent" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M24 4 L44 14 L24 24 L4 14 Z" />
              <path d="M12 18 V28 L24 34 L36 28 V18" />
              <path d="M4 14 V30 L24 40 L44 30 V14" />
            </svg>
            <span className="font-heading text-[10px] tracking-wider uppercase text-text-muted/60">API Gateway</span>
          </div>

          {/* Isometric Encryption node */}
          <div className="flex flex-col items-center gap-3">
            <svg className="w-12 h-12 text-accent" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M24 4 L40 12 V28 L24 44 L8 28 V12 Z" />
              <rect x="18" y="16" width="12" height="12" rx="2" strokeWidth="2" />
              <path d="M24 28 V36" />
            </svg>
            <span className="font-heading text-[10px] tracking-wider uppercase text-text-muted/60">Secure Vault</span>
          </div>
        </div>

      </div>
    </section>
  );
}
