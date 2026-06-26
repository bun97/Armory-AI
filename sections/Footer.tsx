import React from 'react';

const footerLinks = [
  { label: 'AI Strategy', href: '#neural-pitch' },
  { label: 'Custom Agents', href: '#features' },
  { label: 'Process Automation', href: '#tab-features' },
  { label: 'Data Intelligence', href: '#case-studies' },
];

export default function Footer() {
  return (
    <footer className="bg-bg text-text-primary border-t border-text-muted/10 relative overflow-hidden">
      {/* Decorative glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-surface/25 rounded-full filter blur-[100px] pointer-events-none animate-pulse"
        aria-hidden="true"
      />

      {/* CTA banner */}
      <div className="border-b border-text-muted/10 bg-surface/10 py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="font-heading text-accent text-xs uppercase tracking-widest mb-3">
            GET STARTED | DEPLOY NOW
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-black tracking-tight mb-8 max-w-2xl mx-auto leading-tight">
            Ready to deploy your first neural cluster?
          </h2>
          <a
            href="#pricing"
            className="inline-flex px-8 py-4 bg-accent text-bg hover:bg-accent-hover font-heading font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-[var(--dur-micro)] ease-[var(--ease-micro)] shadow-[0_4px_25px_rgba(255,200,1,0.2)] hover:scale-[1.02] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bg"
          >
            Deploy Agent Nodes
          </a>
        </div>
      </div>

      {/* Footer bar */}
      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 focus:outline-none focus-visible:outline-2 focus-visible:outline-accent"
            aria-label="Armory AI — go to homepage"
          >
            <svg
              className="w-6 h-6 text-accent shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-heading font-black tracking-tighter text-sm uppercase text-text-primary">
              Armory<span className="text-accent">AI</span>
            </span>
          </a>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center items-center gap-6 md:gap-8 font-heading text-[10px] uppercase tracking-wider" role="list">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-text-muted/60 hover:text-accent focus:text-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-accent transition-colors duration-[var(--dur-micro)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Copyright */}
          <small className="font-heading text-[9px] text-text-muted/40 uppercase tracking-widest text-center md:text-right">
            © 2026 Armory AI, Inc. All rights reserved.
          </small>
        </div>
      </div>
    </footer>
  );
}
