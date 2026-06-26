'use client';

import React, { useState, useEffect } from 'react';

interface LogMessage {
  time: string;
  type: 'info' | 'success' | 'warning' | 'error';
  text: string;
}

interface WorkflowPreset {
  id: string;
  name: string;
  badge: string;
  description: string;
  steps: {
    title: string;
    duration: number;
    logs: LogMessage[];
  }[];
}

export default function InteractiveDemo() {
  const presets: WorkflowPreset[] = [
    {
      id: 'medical',
      name: 'Clinical Record Sorting',
      badge: 'Healthcare Suite',
      description: 'Automatically parses medical logs, extracts PII-safe symptoms, maps ICD-10 codes, and routes files to regional hospital queues.',
      steps: [
        {
          title: 'Ingesting Ingress Feed',
          duration: 1200,
          logs: [
            { time: '00:01.02', type: 'info', text: 'Connecting to clinical data source (Aetna / Cigna HL7 stream)...' },
            { time: '00:01.40', type: 'success', text: 'Ingested raw payload of 4.2 MB successfully.' },
          ]
        },
        {
          title: 'PII Scrubbing & Anonymization',
          duration: 1500,
          logs: [
            { time: '00:02.10', type: 'info', text: 'Scanning for patient PII (Names, Social Security Numbers)...' },
            { time: '00:02.80', type: 'warning', text: 'PII flags detected in clinical body text.' },
            { time: '00:03.20', type: 'success', text: 'Successfully masked 12 sensitive records. High-fidelity hash generated.' },
          ]
        },
        {
          title: 'ICD-10 Mapping',
          duration: 1400,
          logs: [
            { time: '00:03.90', type: 'info', text: 'Querying medical ontologies for semantic matching...' },
            { time: '00:04.50', type: 'success', text: 'Mapped Symptom [Acute Bronchitis] -> ICD-10 Code [J20.9].' },
          ]
        },
        {
          title: 'Queue Routing & DB Writes',
          duration: 1000,
          logs: [
            { time: '00:05.10', type: 'info', text: 'Writing clinical event records to ScyllaDB...' },
            { time: '00:05.60', type: 'success', text: 'Database write finalized. Latency: 1.2ms.' },
            { time: '00:05.90', type: 'success', text: 'Agent cluster run completed successfully. Pipeline idle.' },
          ]
        }
      ]
    },
    {
      id: 'fintech',
      name: 'Fintech Data Masking',
      badge: 'Secure Vault Suite',
      description: 'Audits transaction payloads, enforces compliance guardrails, hashes private fields, and triggers audit webhooks.',
      steps: [
        {
          title: 'Transaction Audit Trigger',
          duration: 1000,
          logs: [
            { time: '00:01.00', type: 'info', text: 'Incoming bank transfer hook received from Stripe gateway...' },
            { time: '00:01.60', type: 'success', text: 'Retrieved secure signature token verification.' },
          ]
        },
        {
          title: 'Compliance Verification',
          duration: 1600,
          logs: [
            { time: '00:02.10', type: 'info', text: 'Auditing data against AML (Anti-Money Laundering) frameworks...' },
            { time: '00:02.90', type: 'success', text: 'Risk Score: 0.02 (COMPLIANT).' },
          ]
        },
        {
          title: 'AES-256 Envelope Encryption',
          duration: 1300,
          logs: [
            { time: '00:03.40', type: 'info', text: 'Creating encrypted hardware token container...' },
            { time: '00:04.10', type: 'success', text: 'Keys locked in secure Armory Vault container.' },
          ]
        },
        {
          title: 'Webhook Broadcast',
          duration: 1000,
          logs: [
            { time: '00:04.80', type: 'info', text: 'Posting signed webhook to client core server...' },
            { time: '00:05.30', type: 'success', text: 'Webhook verified & acknowledged by remote gateway. Pipeline idle.' },
          ]
        }
      ]
    },
    {
      id: 'devops',
      name: 'Self-Healing API Mesh',
      badge: 'DevOps & Infrastructure',
      description: 'Actively monitors API gateway latency, isolates anomalous server nodes, and rewrites path routes dynamically.',
      steps: [
        {
          title: 'Mesh Latency Audit',
          duration: 900,
          logs: [
            { time: '00:01.05', type: 'info', text: 'Querying node latency metrics from Envoy gateways...' },
            { time: '00:01.40', type: 'error', text: 'Alert: Endpoint /api/checkout reports +1200ms latency anomaly!' },
          ]
        },
        {
          title: 'Node Isolation',
          duration: 1500,
          logs: [
            { time: '00:01.95', type: 'info', text: 'Tracing traffic to specific containers in EU-West-1...' },
            { time: '00:02.50', type: 'warning', text: 'Container node #04-A reporting 99.2% CPU overload.' },
            { time: '00:03.10', type: 'success', text: 'Isolating node #04-A from the active load balancer.' },
          ]
        },
        {
          title: 'Dynamic Traffic Reroute',
          duration: 1200,
          logs: [
            { time: '00:03.60', type: 'info', text: 'Spinning up redundant hot-standby nodes in EU-West-2...' },
            { time: '00:04.40', type: 'success', text: 'Standby node active and healthy. Shared DB connected.' },
          ]
        },
        {
          title: 'Healed Status Emit',
          duration: 1000,
          logs: [
            { time: '00:04.90', type: 'info', text: 'Recalibrating routing mesh paths...' },
            { time: '00:05.40', type: 'success', text: 'Avg latency restored to 12ms. Status: 100% HEALED.' },
          ]
        }
      ]
    }
  ];

  const [activePreset, setActivePreset] = useState<WorkflowPreset>(presets[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [consoleLogs, setConsoleLogs] = useState<LogMessage[]>([]);
  const [progress, setProgress] = useState(0);

  // Set the default log message when workflow resets or changes
  useEffect(() => {
    resetDemo();
  }, [activePreset]);

  const resetDemo = () => {
    setIsRunning(false);
    setCurrentStepIndex(-1);
    setProgress(0);
    setConsoleLogs([
      { time: '00:00.00', type: 'info', text: `System ready. Select a workflow preset and click 'Launch Agent Cluster'.` }
    ]);
  };

  const handleStart = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setCurrentStepIndex(0);
    setConsoleLogs([{ time: '00:00.00', type: 'info', text: `Initializing Armory AI Micro-kernel for [${activePreset.name}]...` }]);
    setProgress(2);

    // Staggered execution of each step
    for (let i = 0; i < activePreset.steps.length; i++) {
      setCurrentStepIndex(i);
      const step = activePreset.steps[i];
      
      // Add logs of this step one by one with a tiny delay
      for (const log of step.logs) {
        await new Promise((resolve) => setTimeout(resolve, step.duration / step.logs.length));
        setConsoleLogs((prev) => [...prev, log]);
      }

      // Update progress bar
      const nextProgress = Math.round(((i + 1) / activePreset.steps.length) * 100);
      setProgress(nextProgress);
    }

    setIsRunning(false);
  };

  return (
    <section 
      id="demo" 
      aria-labelledby="demo-heading" 
      className="py-24 bg-bg text-text-primary border-t border-text-muted/10 relative overflow-hidden"
    >
      {/* Dynamic Grid Accent */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#8ab4b1_1px,transparent_1px),linear-gradient(to_bottom,#8ab4b1_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-left max-w-2xl mb-16">
          <p className="font-heading text-accent text-xs uppercase tracking-widest mb-3">SANDBOX PLAYGROUND</p>
          <h2 id="demo-heading" className="font-heading text-3xl md:text-5xl font-bold tracking-tight mb-4 text-text-primary">
            Armory AI in action
          </h2>
          <p className="font-body text-text-muted/70 text-sm md:text-base leading-relaxed">
            See how our stateful agents process critical production pipelines. Choose an enterprise workflow preset below to watch Armory AI automate decisions and auto-heal.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-surface/50 border border-text-muted/10 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
          
          {/* Preset Selector Panel (Left - 4 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="font-heading text-[10px] text-text-muted/40 uppercase tracking-widest block">Select AI Blueprint</span>
              
              <div className="space-y-3" role="tablist" aria-label="Workflow presets">
                {presets.map((preset) => {
                  const isSelected = activePreset.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => !isRunning && setActivePreset(preset)}
                      disabled={isRunning}
                      role="tab"
                      aria-selected={isSelected}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-[var(--dur-micro)] flex flex-col justify-between cursor-pointer focus:outline-none ${
                        isSelected 
                          ? 'bg-card/20 border-accent text-text-primary shadow-[0_4px_20px_rgba(242,197,34,0.05)]' 
                          : isRunning 
                            ? 'bg-surface/20 border-text-muted/5 opacity-50 cursor-not-allowed'
                            : 'bg-surface/30 border-text-muted/10 hover:border-text-muted/30 text-text-muted'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-1">
                        <span className="font-heading font-bold text-xs uppercase tracking-wider">{preset.name}</span>
                        <span className="text-[9px] font-heading px-2 py-0.5 bg-bg/60 border border-text-muted/10 rounded-full text-accent">{preset.badge}</span>
                      </div>
                      <p className="font-body text-[11px] text-text-muted/70 leading-normal mt-2">
                        {preset.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Launch Action */}
            <div className="pt-4 border-t border-text-muted/10">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleStart}
                  disabled={isRunning}
                  className={`flex-1 py-4 px-6 rounded-xl font-heading font-bold text-xs uppercase tracking-wider text-center transition-all duration-[var(--dur-micro)] focus:outline-none ${
                    isRunning
                      ? 'bg-surface border border-text-muted/20 text-text-muted/50 cursor-not-allowed animate-pulse'
                      : 'bg-accent text-bg hover:bg-accent-hover active:scale-[0.98] cursor-pointer shadow-[0_4px_20px_rgba(242,197,34,0.15)]'
                  }`}
                >
                  {isRunning ? 'Cluster running...' : 'Launch Agent Cluster'}
                </button>
                
                <button
                  onClick={resetDemo}
                  disabled={isRunning}
                  className="px-4 py-4 bg-surface-light/5 border border-text-muted/10 hover:border-text-muted/30 text-text-primary rounded-xl font-heading text-xs uppercase tracking-wider transition-colors duration-[var(--dur-micro)] focus:outline-none disabled:opacity-40"
                  title="Reset Sandbox"
                >
                  Reset
                </button>
              </div>
            </div>

          </div>

          {/* Interactive Live Screen Console (Right - 7 cols) */}
          <div className="lg:col-span-7 flex flex-col bg-bg border border-text-muted/15 rounded-xl overflow-hidden min-h-[400px]">
            
            {/* Header / Meta Bar */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-text-muted/10 bg-surface/30">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-500 animate-ping' : 'bg-accent'}`} />
                <span className="font-heading text-[10px] uppercase font-bold text-text-primary tracking-widest">
                  ARMORY_KERNEL_CONSOLE v4.0.1
                </span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[9px] text-text-muted/50 uppercase">
                <span>BUFFER: ACTIVE</span>
                <span className="hidden sm:inline">|</span>
                <span className="hidden sm:inline">STATE: {isRunning ? 'ORCHESTRATING' : 'IDLE'}</span>
              </div>
            </div>

            {/* Progress Status Bar */}
            <div className="w-full bg-surface/20 h-1.5 border-b border-text-muted/10 relative">
              <div 
                className="bg-accent h-full transition-all duration-300 ease-out" 
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Simulated Live Step indicators */}
            <div className="grid grid-cols-4 border-b border-text-muted/10 bg-surface/10 py-2 px-3 text-center text-[9px] font-heading uppercase tracking-wider">
              {activePreset.steps.map((step, idx) => {
                const isCompleted = idx < currentStepIndex || (!isRunning && currentStepIndex === activePreset.steps.length - 1);
                const isActive = isRunning && idx === currentStepIndex;
                return (
                  <div 
                    key={step.title}
                    className={`transition-colors duration-[var(--dur-micro)] flex flex-col items-center border-r last:border-r-0 border-text-muted/10 ${
                      isActive 
                        ? 'text-accent font-black' 
                        : isCompleted 
                          ? 'text-green-400' 
                          : 'text-text-muted/30'
                    }`}
                  >
                    <span>Step 0{idx + 1}</span>
                    <span className="text-[7px] font-body truncate max-w-full block mt-0.5 opacity-85 px-1">{step.title}</span>
                  </div>
                );
              })}
            </div>

            {/* Main Logs Output Viewport */}
            <div className="flex-1 p-5 font-mono text-[11px] overflow-y-auto space-y-3.5 flex flex-col justify-start max-h-[320px] scrollbar-thin">
              {consoleLogs.map((log, i) => {
                let textClass = 'text-text-muted/80';
                let typeBadge = '[INFO]';
                
                if (log.type === 'success') {
                  textClass = 'text-green-400';
                  typeBadge = '[SUCCESS]';
                } else if (log.type === 'warning') {
                  textClass = 'text-accent';
                  typeBadge = '[WARNING]';
                } else if (log.type === 'error') {
                  textClass = 'text-red-400 font-bold';
                  typeBadge = '[FAIL]';
                }

                return (
                  <div key={i} className="flex items-start gap-2.5 leading-relaxed tracking-wide animate-[fadeIn_150ms_ease-out]">
                    <span className="text-text-muted/30 select-none">{log.time}</span>
                    <span className={`${textClass} font-bold mr-1 shrink-0`}>{typeBadge}</span>
                    <span className={textClass}>{log.text}</span>
                  </div>
                );
              })}
              
              {/* Autoscroll / pulse line */}
              {isRunning && (
                <div className="flex items-center gap-2 text-accent text-[11px] animate-pulse">
                  <span>▸</span>
                  <span className="font-bold">Executing sub-second routing processes...</span>
                </div>
              )}
            </div>

            {/* Output Panel Info Footer */}
            <div className="border-t border-text-muted/10 px-5 py-4 bg-surface/20 flex flex-col sm:flex-row justify-between items-center text-[9px] font-heading text-text-muted/40 uppercase tracking-widest gap-2">
              <span>METRIC: SECURE ENVELOPE VERIFIED</span>
              <span>100% SECURE SANDBOX ENVIRONMENT</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
