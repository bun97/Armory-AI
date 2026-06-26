import React from 'react';

interface CaseStudy {
  id: string;
  brandName: string;
  projectName: string;
  description: string;
  date: string;
  color: string; // Tailwind bg color class
}

const caseStudiesList: CaseStudy[] = [
  {
    id: 'cigna',
    brandName: 'Cigna',
    projectName: 'Cigna Smart Health Systems',
    description: 'Deployed 4,200 autonomous clinical record sorting agents, reducing medical file routing latency by 82% across 14 server regions.',
    date: '2026',
    color: 'bg-[#0f172a]',
  },
  {
    id: 'aetna',
    brandName: 'Aetna',
    projectName: 'Aetna Health Data Ecosystem',
    description: 'Enacted decentralized patient data masking layers, safeguarding end-to-end PII parsing while servicing 3.1M telemetry events daily.',
    date: '2026',
    color: 'bg-[#1e293b]',
  },
  {
    id: 'anthem',
    brandName: 'Anthem',
    projectName: 'Anthem Neural Care Network',
    description: 'Built multi-agent diagnostic fallback cascades, securing 99.999% network uptime for real-time claims and verification cycles.',
    date: '2026',
    color: 'bg-[#334155]',
  },
];

export default function CaseStudies() {
  return (
    <section 
      id="case-studies" 
      aria-labelledby="cs-heading" 
      className="py-24 bg-surface-light text-text-dark border-t border-text-muted/10"
    >
      <div className="max-w-7xl mx-auto px-6">
        <header className="mb-16 text-left max-w-2xl">
          <p className="font-heading text-text-dark/40 text-xs uppercase tracking-widest mb-3">ENTERPRISE VALIDATION</p>
          <h2 id="cs-heading" className="font-heading text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Proven neural solutions
          </h2>
          <p className="font-body text-text-dark/60 text-sm md:text-base">
            See how the world's most demanding health clusters utilize our micro-kernels to orchestrate millions of secure patient routines.
          </p>
        </header>

        {/* Case Studies Row-List */}
        <ul role="list" className="space-y-4">
          {caseStudiesList.map((study) => (
            <li 
              key={study.id}
              className="group relative block w-full p-6 md:p-8 bg-transparent border-b border-text-dark/10 transition-all duration-[var(--dur-micro)] ease-[var(--ease-micro)] hover:bg-[var(--color-card)]/20 rounded-2xl cursor-pointer"
            >
              {/* Row grid structure: 4 columns in desktop, responsive layout */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                
                {/* Col 1: Brand color block (200px wide) */}
                <div className="md:col-span-3 lg:col-span-2">
                  <div className={`w-full md:w-[160px] h-14 rounded-lg flex items-center justify-center text-text-primary font-heading font-black tracking-widest uppercase text-xs shadow-inner ${study.color}`}>
                    {study.brandName}
                  </div>
                </div>

                {/* Col 2: Date string */}
                <div className="md:col-span-2 lg:col-span-1">
                  <span className="font-heading text-xs text-text-dark/40 block font-medium">
                    {study.date}
                  </span>
                </div>

                {/* Col 3: Project name & description (in JetBrains Mono / font-heading) */}
                <div className="md:col-span-6 lg:col-span-8">
                  <h3 className="font-body text-base md:text-lg font-bold text-text-dark mb-1 group-hover:text-text-dark transition-colors">
                    {study.projectName}
                  </h3>
                  <p className="font-heading text-xs md:text-sm text-text-dark/70 leading-relaxed font-mono">
                    {study.description}
                  </p>
                </div>

                {/* Col 4: Chevron Icon (transforms on hover via CSS :hover selector / group-hover) */}
                <div className="md:col-span-1 flex justify-end">
                  <svg 
                    className="w-5 h-5 text-text-dark/30 group-hover:text-text-dark transform group-hover:translate-x-1.5 transition-all duration-[var(--dur-micro)] ease-[var(--ease-micro)] shrink-0"
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor" 
                    strokeWidth="2.5"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>

              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
