'use client';

import React, { useRef, useEffect } from 'react';
import Accordion, { AccordionItemData } from '@/components/Accordion';

interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const featuresList: FeatureItem[] = [
  {
    title: 'Infinite Visual Canvas',
    description: 'Map out multi-step agent behaviors visually with drag-and-drop connectors, infinite zoom, and smart auto-layouts.',
    icon: (
      <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1V5zM5 14a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1H6a1 1 0 01-1-1v-3zM14 14a1 1 0 011-1h3a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-3z" />
      </svg>
    ),
  },
  {
    title: 'Autonomous Execution',
    description: 'Deploy self-healing agents that make decisions, branch conditionally, recover from failures, and orchestrate tools on the fly.',
    icon: (
      <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
  },
  {
    title: 'End-to-End Encryption',
    description: 'Keep enterprise data secure with AES-256 state encryption, field-level PII filters, and self-hosted key management options.',
    icon: (
      <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    title: 'Production-Ready Stack',
    description: 'Instantly integrate your workflows with Slack, Salesforce, GitHub, Jira, and internal custom databases without writing boilerplate.',
    icon: (
      <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
  },
];

export default function Features() {
  const activeIndex = useRef<number>(-1);
  const bentoRefs = useRef<(HTMLElement | null)[]>([]);
  const accordionRefs = useRef<(HTMLElement | null)[]>([]);

  const MOBILE_BP = 768;

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      const width = entries[0].contentRect.width;
      const isMobile = width < MOBILE_BP;

      if (isMobile && activeIndex.current >= 0) {
        // Transfer active bento index to accordion
        const idx = activeIndex.current;
        
        // Close all accordion panels first
        accordionRefs.current.forEach((el, i) => {
          if (el) el.dataset.open = 'false';
        });
        
        // Open the transferred index
        if (accordionRefs.current[idx]) {
          accordionRefs.current[idx]!.dataset.open = 'true';
          
          // Toggle aria attributes inside accordion element
          const triggerBtn = accordionRefs.current[idx]!.querySelector('button');
          if (triggerBtn) {
            triggerBtn.setAttribute('aria-expanded', 'true');
          }
          
          // Scroll into view so user doesn't lose context
          accordionRefs.current[idx]!.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'nearest', 
          });
        }
      }
    });

    observer.observe(document.documentElement);
    return () => observer.disconnect();
  }, []);

  const handleMouseEnter = (index: number) => {
    if (bentoRefs.current[index]) {
      bentoRefs.current[index]!.dataset.active = 'true';
    }
    activeIndex.current = index;
  };

  const handleMouseLeave = (index: number) => {
    if (bentoRefs.current[index]) {
      bentoRefs.current[index]!.dataset.active = 'false';
    }
    activeIndex.current = -1;
  };

  // Convert featuresList to AccordionItemData
  const accordionItems: AccordionItemData[] = featuresList.map((f) => ({
    title: f.title,
    content: (
      <div className="flex flex-col gap-3">
        <p className="font-body text-text-muted/80">{f.description}</p>
        <div className="flex items-center gap-2 mt-2">
          <div className="p-2 bg-surface rounded-lg">{f.icon}</div>
          <span className="font-heading text-[10px] text-accent uppercase tracking-widest">Active Feature Module</span>
        </div>
      </div>
    ),
  }));

  return (
    <section 
      id="features" 
      aria-labelledby="features-heading" 
      className="py-24 bg-bg text-text-primary border-t border-text-muted/10 relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <p className="font-heading text-accent text-xs uppercase tracking-widest mb-3">ARCHITECTURE CAPABILITIES</p>
          <h2 id="features-heading" className="font-heading text-3xl md:text-5xl font-bold tracking-tight">
            Engineered for elite orchestration
          </h2>
        </div>

        {/* BENTO GRID (Visible on Desktop / md and up) */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* Large Cell: AI Workflow Canvas Mockup */}
          <div className="col-span-1 md:col-span-2 md:row-span-2 bg-surface/20 border border-text-muted/10 rounded-3xl p-8 flex flex-col justify-between overflow-hidden relative min-h-[450px]">
            {/* Grid bg pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" aria-hidden="true" />
            
            <div className="relative z-10 flex items-center justify-between border-b border-text-muted/10 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
                <span className="font-heading text-xs tracking-wider uppercase text-text-muted">NEURAL_CANVAS_V4 | LIVE STATE</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[9px] text-text-muted/40 uppercase">
                <span>FPS: 60</span>
                <span className="mx-1">|</span>
                <span>Zoom: 85%</span>
              </div>
            </div>

            {/* Simulated interactive workflow canvas */}
            <div className="relative flex-1 flex flex-col justify-center items-center min-h-[250px] z-10">
              {/* Center scanline effect */}
              <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-accent/30 to-transparent animate-pulse pointer-events-none" />

              {/* Node 1: User Query */}
              <div className="absolute top-4 left-6 p-4 bg-surface border border-text-muted/20 rounded-xl max-w-[180px] shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="font-heading text-[10px] tracking-widest text-text-muted uppercase">Query_Trigger</span>
                </div>
                <p className="font-body text-[10px] text-text-primary/70">"Optimize supply route for APAC shipment"</p>
              </div>

              {/* Connecting lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" aria-hidden="true">
                <path d="M 180 65 Q 260 65 260 140" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeDasharray="4 4" />
                <path d="M 260 180 Q 260 250 180 250" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" />
                <path d="M 380 160 H 420" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeDasharray="4 4" />
              </svg>

              {/* Node 2: Classifier Agent */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 bg-surface border-2 border-accent rounded-xl max-w-[200px] shadow-xl text-center z-20">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                  <span className="font-heading text-[10px] tracking-widest text-accent uppercase font-black">Agent: Router</span>
                </div>
                <p className="font-body text-[10px] text-text-primary">Evaluating routing pathways via logistics-Llama-3</p>
                <div className="mt-2.5 px-2 py-1 bg-bg text-accent font-heading text-[8px] tracking-wider rounded uppercase">Executing Node</div>
              </div>

              {/* Node 3: Database action */}
              <div className="absolute bottom-4 left-6 p-4 bg-surface border border-text-muted/20 rounded-xl max-w-[180px] shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="font-heading text-[10px] tracking-widest text-text-muted uppercase">Data_Scylla</span>
                </div>
                <p className="font-body text-[10px] text-text-primary/70">Pulled global fleet metrics in 4ms.</p>
              </div>

              {/* Node 4: Output channel */}
              <div className="absolute top-1/3 right-6 p-4 bg-surface border border-text-muted/20 rounded-xl max-w-[160px] shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="font-heading text-[10px] tracking-widest text-text-muted uppercase">Dispatch_Slack</span>
                </div>
                <p className="font-body text-[10px] text-text-primary/70">Delivered payload securely.</p>
              </div>
            </div>

            <div className="relative z-10 mt-6 border-t border-text-muted/10 pt-4 flex items-center justify-between">
              <span className="font-body text-xs text-text-muted/60">Canvas auto-syncs state changes across distributed teams.</span>
              <a href="#pricing" className="font-heading text-xs text-accent uppercase tracking-wider hover:underline">Launch Canvas →</a>
            </div>
          </div>

          {/* 4 Smaller cells: Feature Cards */}
          {featuresList.map((f, idx) => (
            <article
              key={idx}
              ref={(el) => {
                bentoRefs.current[idx] = el;
              }}
              onMouseEnter={() => handleMouseEnter(idx)}
              onMouseLeave={() => handleMouseLeave(idx)}
              data-active="false"
              className="feature-card bg-surface/30 border border-text-muted/10 rounded-3xl p-6 flex flex-col justify-between"
            >
              <div className="p-3 bg-surface rounded-2xl w-fit mb-6">
                {f.icon}
              </div>
              <div>
                <h3 className="font-body text-lg font-bold text-text-primary mb-2 tracking-tight">{f.title}</h3>
                <p className="font-body text-sm text-text-muted/80 leading-relaxed">{f.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* ACCORDION LIST (Visible on Mobile / < md) */}
        <div className="block md:hidden">
          <Accordion 
            items={accordionItems} 
            itemRefs={accordionRefs as any}
            className="border-t border-text-muted/10 mt-8"
          />
        </div>
      </div>
    </section>
  );
}
