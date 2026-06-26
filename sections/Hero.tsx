import React from 'react';

const brandLogos = [
  { name: 'ScyllaDB', id: 'scylla' },
  { name: 'Salesforce', id: 'salesforce' },
  { name: 'Slack', id: 'slack' },
  { name: 'GitHub', id: 'github' },
  { name: 'Atlassian', id: 'atlassian' },
  { name: 'Snowflake', id: 'snowflake' },
  { name: 'Discord', id: 'discord' },
  { name: 'Oracle', id: 'oracle' },
];

// Duplicate for seamless infinite marquee
const marqueeLogos = [...brandLogos, ...brandLogos];

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[95svh] flex flex-col justify-between bg-bg text-text-primary pt-32 pb-16 overflow-hidden"
    >
      {/* Decorative ambient glows — hidden from assistive tech */}
      <div
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-surface/30 rounded-full filter blur-[100px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[550px] h-[550px] bg-accent/5 rounded-full filter blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Two-column layout */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center flex-1 w-full">

        {/* Left: Copy & CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface/40 border border-text-muted/10 rounded-full text-[10px] font-heading text-accent mb-6 w-fit uppercase tracking-widest"
            aria-label="Status: live production deploy"
          >
            <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" aria-hidden="true" />
            <span>AR_NODE_ACTIVE | LIVE PRODUCTION DEPLOY</span>
          </div>

          <h1
            id="hero-heading"
            className="hero-headline font-heading font-black tracking-tight leading-[0.95] mb-6"
            style={{ fontSize: 'clamp(44px, 6.5vw, 84px)' }}
          >
            Power your future with <span className="text-accent">AI</span>
          </h1>

          <p className="hero-sub font-body text-text-muted/80 text-sm sm:text-base md:text-lg max-w-xl mb-10 leading-relaxed">
            Deploy self-orchestrating AI agents across your existing enterprise architecture.
            Map behaviors, trigger toolboxes, and execute high-fidelity work pipelines at speed.
          </p>

          <div className="hero-cta flex flex-wrap items-center gap-4">
            <a
              href="#pricing"
              className="px-8 py-4 bg-transparent border border-text-primary text-text-primary hover:bg-accent hover:text-bg hover:border-accent font-heading font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-all duration-[var(--dur-micro)] ease-[var(--ease-micro)] focus:outline-none focus-visible:outline-2 focus-visible:outline-accent"
            >
              Build a workflow
            </a>
            <a
              href="#features"
              className="px-8 py-4 bg-surface/50 border border-text-muted/10 text-text-primary hover:border-accent hover:text-accent font-heading font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-all duration-[var(--dur-micro)] ease-[var(--ease-micro)] focus:outline-none focus-visible:outline-2 focus-visible:outline-accent"
            >
              Get Started →
            </a>
          </div>
        </div>

        {/* Right: Decorative SVG illustration */}
        <div
          className="lg:col-span-5 flex justify-center items-center h-full relative"
          aria-hidden="true"
          role="presentation"
        >
          <div className="w-full max-w-[420px] aspect-square relative flex items-center justify-center">
            <div className="absolute inset-0 border border-text-muted/10 rounded-full flex items-center justify-center animate-[spin_50s_linear_infinite] opacity-40">
              <div className="w-[85%] h-[85%] border border-dashed border-text-muted/20 rounded-full" />
              <div className="w-[60%] h-[60%] border border-text-muted/10 rounded-full" />
            </div>

            <svg
              className="w-full h-full text-accent"
              viewBox="0 0 400 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="200" cy="200" r="48" fill="var(--color-surface)" stroke="var(--color-accent)" strokeWidth="3" className="animate-pulse" />
              <rect x="184" y="184" width="32" height="32" rx="4" fill="var(--color-accent)" className="animate-[spin_8s_linear_infinite]" style={{ transformOrigin: '200px 200px' }} />
              <circle cx="200" cy="200" r="110" stroke="rgba(255, 200, 1, 0.15)" strokeWidth="1.5" />
              <circle cx="200" cy="200" r="160" stroke="rgba(255, 200, 1, 0.08)" strokeWidth="1.5" strokeDasharray="6 6" />
              <g className="animate-[bounce_4s_ease-in-out_infinite]">
                <line x1="200" y1="200" x2="110" y2="110" stroke="var(--color-accent)" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="110" cy="110" r="8" fill="var(--color-bg)" stroke="var(--color-accent)" strokeWidth="2" />
                <circle cx="110" cy="110" r="3" fill="var(--color-accent)" />
              </g>
              <g className="animate-[bounce_3s_ease-in-out_infinite_0.5s]">
                <line x1="200" y1="200" x2="310" y2="150" stroke="var(--color-accent)" strokeWidth="1.5" />
                <circle cx="310" cy="150" r="10" fill="var(--color-bg)" stroke="var(--color-accent)" strokeWidth="2.5" />
                <circle cx="310" cy="150" r="4" fill="var(--color-accent)" />
              </g>
              <g className="animate-[bounce_5s_ease-in-out_infinite_1s]">
                <line x1="200" y1="200" x2="140" y2="300" stroke="var(--color-accent)" strokeWidth="1" />
                <circle cx="140" cy="300" r="6" fill="var(--color-bg)" stroke="var(--color-accent)" strokeWidth="1.5" />
                <circle cx="140" cy="300" r="2.5" fill="var(--color-accent)" />
              </g>
              <g className="animate-[bounce_4.5s_ease-in-out_infinite_1.5s]">
                <line x1="200" y1="200" x2="280" y2="290" stroke="var(--color-accent)" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="280" cy="290" r="8" fill="var(--color-bg)" stroke="var(--color-accent)" strokeWidth="2" />
                <circle cx="280" cy="290" r="3" fill="var(--color-accent)" />
              </g>
              <circle cx="200" cy="90" r="4" fill="var(--color-accent)" className="animate-[spin_12s_linear_infinite]" style={{ transformOrigin: '200px 200px' }} />
              <circle cx="200" cy="40" r="5" fill="var(--color-accent)" className="animate-[spin_18s_linear_infinite_reverse]" style={{ transformOrigin: '200px 200px' }} />
            </svg>
          </div>
        </div>
      </div>

      {/* Logo marquee — decorative, hidden from AT */}
      <div
        aria-hidden="true"
        className="relative border-t border-b border-text-muted/10 bg-surface/10 py-6 overflow-hidden w-full select-none"
      >
        <div className="flex w-[200%] animate-marquee">
          {marqueeLogos.map((logo, index) => (
            <div
              key={`${logo.id}-${index}`}
              className="w-[12.5%] flex items-center justify-center gap-2 font-heading font-black tracking-widest text-[11px] text-text-muted/40 uppercase whitespace-nowrap"
            >
              <svg className="w-2.5 h-2.5 text-accent opacity-50" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
              </svg>
              <span>{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
