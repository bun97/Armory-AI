'use client';

import React, { useState, useRef } from 'react';

interface TabItem {
  id: string;
  label: string;
  heading: string;
  description: string;
  badge: string;
  mockup: React.ReactNode;
}

export default function TabFeatures() {
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabs: TabItem[] = [
    {
      id: 'discovery',
      label: 'DISCOVERY',
      heading: 'Uncover workflow bottlenecks',
      description: 'Connect Armory AI to your telemetry dashboards, slack channels, or event logs. Our engine automatically parses transaction cycles, visualizes communication clusters, and maps out optimal node structures ready for agent deployment.',
      badge: 'Discovery Phase',
      mockup: (
        <div className="w-full h-full flex flex-col justify-between p-6">
          <div className="flex items-center justify-between border-b border-text-muted/10 pb-3">
            <span className="font-heading text-[10px] text-accent font-bold uppercase tracking-widest">DISCOVER_ENGINE_V1</span>
            <span className="font-mono text-[9px] text-text-muted/40 uppercase">Mode: Passive Telemetry</span>
          </div>
          {/* Simulated node scanner graph */}
          <div className="flex-1 flex flex-col justify-center gap-4 relative py-4">
            <div className="p-3 bg-bg/50 border border-text-muted/10 rounded-xl flex items-center justify-between animate-pulse">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span className="font-heading text-[10px] text-text-primary">Slack Ingress Feed</span>
              </div>
              <span className="font-heading text-[9px] text-text-muted/60 uppercase">Analysed 4.2k messages</span>
            </div>
            <div className="p-3 bg-bg/50 border border-text-muted/10 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span className="font-heading text-[10px] text-text-primary">Scylla DB Query Latency</span>
              </div>
              <span className="font-heading text-[9px] text-accent uppercase font-black">Anomaly Detected +340ms</span>
            </div>
          </div>
          <div className="border-t border-text-muted/10 pt-3">
            <span className="font-heading text-[9px] text-text-muted/50 uppercase block">Output: Recommended 2 agent nodes at bottleneck points</span>
          </div>
        </div>
      ),
    },
    {
      id: 'analysis',
      label: 'ANALYSIS',
      heading: 'Map deep data dependencies',
      description: 'Deeply audit database permissions, PII boundaries, and latency vectors in real-time. Armory AI delivers high-fidelity cost-benefit simulations of agent performance, checking structural routing integrity before executing a single line of logic.',
      badge: 'Analysis Phase',
      mockup: (
        <div className="w-full h-full flex flex-col justify-between p-6">
          <div className="flex items-center justify-between border-b border-text-muted/10 pb-3">
            <span className="font-heading text-[10px] text-accent font-bold uppercase tracking-widest">PII_SECURITY_AUDITOR</span>
            <span className="font-mono text-[9px] text-text-muted/40 uppercase">STATE: COMPLIANT</span>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-3">
            <div className="text-left">
              <span className="font-heading text-[9px] text-text-muted/50 block">Audit Pathway: Customer_Record_Ingress</span>
              <div className="h-2 bg-bg rounded-full mt-1.5 overflow-hidden">
                <div className="h-full bg-accent rounded-full" style={{ width: '85%' }} />
              </div>
            </div>
            <ul role="list" className="space-y-1 text-[10px] font-heading text-text-muted/80">
              <li className="flex items-center gap-2">
                <span className="text-accent">✓</span> Encryption: AES-256-GCM Active
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent">✓</span> PII Masking: Automatic (Tax ID, IP Redacted)
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent">✓</span> Zero Data Leakage Vectors Found
              </li>
            </ul>
          </div>
          <div className="border-t border-text-muted/10 pt-3">
            <span className="font-heading text-[9px] text-text-muted/50 uppercase block">Cost saving projection: -41% compute overhead</span>
          </div>
        </div>
      ),
    },
    {
      id: 'training',
      label: 'TRAINING',
      heading: 'Stitch behaviors & guardrails',
      description: 'Stitch granular semantic boundaries and agent instructions effortlessly. Ground your LLM models in secure local databases and configure strict validation filters to eliminate hallucinations while maintaining extreme accuracy.',
      badge: 'Training Phase',
      mockup: (
        <div className="w-full h-full flex flex-col justify-between p-6">
          <div className="flex items-center justify-between border-b border-text-muted/10 pb-3">
            <span className="font-heading text-[10px] text-accent font-bold uppercase tracking-widest">GUARDRAIL_COMPILER</span>
            <span className="font-mono text-[9px] text-text-muted/40 uppercase">VERSION: 2.1-STABLE</span>
          </div>
          <div className="flex-1 flex flex-col justify-center font-heading text-[10px] space-y-3">
            <div className="bg-bg/60 p-2.5 rounded border border-text-muted/10 text-left text-[9px] leading-relaxed">
              <span className="text-accent font-black">SYSTEM_PROMPT:</span> "You are an autonomous logistics router. You have ZERO authority to approve refunds exceeding $100."
            </div>
            <div className="flex items-center justify-between px-1">
              <span className="text-text-muted/60">Hallucination Threshold:</span>
              <span className="text-accent font-bold">0.02%</span>
            </div>
          </div>
          <div className="border-t border-text-muted/10 pt-3">
            <span className="font-heading text-[9px] text-text-muted/50 uppercase block">Status: Behavior boundaries loaded successfully</span>
          </div>
        </div>
      ),
    },
    {
      id: 'deploy',
      label: 'DEPLOY',
      heading: 'One-click cluster execution',
      description: 'Compile your agent graphs into a secure, distributed micro-kernel. Monitor real-time transaction logs, monitor self-healing patterns, and track performance scores across your entire network from a unified pane.',
      badge: 'Deploy Phase',
      mockup: (
        <div className="w-full h-full flex flex-col justify-between p-6">
          <div className="flex items-center justify-between border-b border-text-muted/10 pb-3">
            <span className="font-heading text-[10px] text-accent font-bold uppercase tracking-widest">DEPLOYMENT_STREAM_ACTIVE</span>
            <span className="font-mono text-[9px] text-text-muted/40 uppercase text-accent animate-pulse">● LIVE</span>
          </div>
          <div className="flex-1 flex flex-col justify-center font-heading text-[9px] text-text-muted/80 space-y-1 text-left">
            <p className="text-accent font-black">Compiling cluster graph...</p>
            <p className="opacity-80">✓ Nodes compiled: 4/4</p>
            <p className="opacity-80">✓ Sub-second latency tunnels built.</p>
            <p className="opacity-80">✓ Deployment successful on Scylla-Cigna cluster.</p>
            <p className="text-accent font-black">Active processes running: 42,900</p>
          </div>
          <div className="border-t border-text-muted/10 pt-3">
            <span className="font-heading text-[9px] text-text-muted/50 uppercase block">Micro-kernel live execution metrics: 100% stable</span>
          </div>
        </div>
      ),
    },
  ];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const lastIndex = tabs.length - 1;
    let nextIndex = activeTab;

    switch (e.key) {
      case 'ArrowRight':
        nextIndex = activeTab === lastIndex ? 0 : activeTab + 1;
        break;
      case 'ArrowLeft':
        nextIndex = activeTab === 0 ? lastIndex : activeTab - 1;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = lastIndex;
        break;
      default:
        return;
    }

    e.preventDefault();
    setActiveTab(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section 
      id="tab-features" 
      aria-labelledby="tab-features-heading" 
      className="py-24 bg-bg text-text-primary border-t border-text-muted/10 relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-16">
          <p className="font-heading text-accent text-xs uppercase tracking-widest mb-3">LOGIC PIPELINE LIFECYCLE</p>
          <h2 id="tab-features-heading" className="font-heading text-3xl md:text-5xl font-bold tracking-tight">
            How we operationalize
          </h2>
        </div>

        {/* 50/50 Split Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl border border-text-muted/10 overflow-hidden shadow-2xl items-stretch">
          
          {/* Left Column: Dark bg with responsive simulated Mockup Screenshot */}
          <div className="bg-surface/10 p-12 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-text-muted/10 relative overflow-hidden min-h-[350px]">
            {/* Geometric grid pattern overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" aria-hidden="true" />
            
            <div className="w-full max-w-[380px] h-[240px] bg-surface rounded-2xl border border-text-muted/10 relative overflow-hidden shadow-inner flex flex-col justify-between">
              {/* Render simulated mockup corresponding to the active tab, with fade effects */}
              {tabs.map((tab, idx) => {
                const isActive = activeTab === idx;
                return (
                  <div
                    key={tab.id}
                    className="absolute inset-0 transition-all duration-[var(--dur-layout)] ease-[var(--ease-layout)]"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? 'scale(1)' : 'scale(0.95)',
                      pointerEvents: isActive ? 'auto' : 'none',
                    }}
                    aria-hidden={!isActive}
                  >
                    {tab.mockup}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Light bg with tab content text */}
          <div className="bg-surface-light p-8 md:p-12 flex flex-col justify-between text-text-dark">
            
            {/* ARIA tablist with custom keyboard navigation */}
            <div 
              role="tablist" 
              aria-label="Platform features"
              onKeyDown={handleKeyDown}
              className="flex flex-wrap items-center gap-2 border-b border-text-dark/10 pb-6 mb-8"
            >
              {tabs.map((tab, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => { tabRefs.current[idx] = el; }}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`panel-${tab.id}`}
                    id={`tab-${tab.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveTab(idx)}
                    className={`px-4 py-2 font-heading text-[10px] uppercase tracking-wider rounded-lg transition-all duration-[var(--dur-micro)] cursor-pointer focus:outline-none ${
                      isActive 
                        ? 'bg-text-dark text-surface-light font-bold shadow-md' 
                        : 'text-text-dark/60 hover:text-text-dark hover:bg-text-dark/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tabpanels switching via CSS transitions to avoid flash layout */}
            <div className="relative flex-1 flex flex-col justify-center min-h-[180px]">
              {tabs.map((tab, idx) => {
                const isActive = activeTab === idx;
                return (
                  <div
                    key={tab.id}
                    role="tabpanel"
                    id={`panel-${tab.id}`}
                    aria-labelledby={`tab-${tab.id}`}
                    tabIndex={0}
                    className="transition-all duration-200 ease-[var(--ease-micro)] text-left"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: isActive ? 'translateY(0)' : 'translateY(8px)',
                      pointerEvents: isActive ? 'auto' : 'none',
                      position: isActive ? 'relative' : 'absolute',
                    }}
                  >
                    <span className="font-heading text-[10px] text-accent-hover uppercase tracking-widest block mb-2 font-bold">
                      {tab.badge}
                    </span>
                    <h3 className="font-heading text-xl md:text-2xl font-black text-text-dark tracking-tight mb-4 leading-tight">
                      {tab.heading}
                    </h3>
                    <p className="font-body text-xs md:text-sm text-text-dark/70 leading-relaxed">
                      {tab.description}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
