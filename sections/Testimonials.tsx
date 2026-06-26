import React from 'react';

interface Testimonial {
  id: string;
  companyName: string;
  headline: string;
  body: string;
  stars: number;
  logo: React.ReactNode;
}

const testimonialsList: Testimonial[] = [
  {
    id: 'cigna-tm',
    companyName: 'CIGNA HEALTH',
    headline: 'Incredible clinical accuracy',
    body: 'Integrating Armory AI cut our file-processing overhead in half. Clinical routing was perfect on launch day with zero manual review needed.',
    stars: 5,
    logo: (
      <svg className="w-6 h-6 text-text-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    id: 'aetna-tm',
    companyName: 'AETNA GROUP',
    headline: 'Security is second to none',
    body: 'Their PII filter modules and end-to-end security layers let us automate core logistics workflows we previously thought were impossible.',
    stars: 5,
    logo: (
      <svg className="w-6 h-6 text-text-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    id: 'anthem-tm',
    companyName: 'ANTHEM LIFE',
    headline: 'Scale was instantaneous',
    body: 'Handling millions of check actions across disparate systems became routine. We were able to scale up production clusters in days, not quarters.',
    stars: 5,
    logo: (
      <svg className="w-6 h-6 text-text-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: 'scylla-tm',
    companyName: 'SCYLLA CLOUD',
    headline: 'Unparalleled throughput',
    body: 'We tested hundreds of other autonomous agents, but Armory AI is the only platform that handles high-throughput database operations with zero latency.',
    stars: 5,
    logo: (
      <svg className="w-6 h-6 text-text-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
  },
];

export default function Testimonials() {
  return (
    <section 
      id="testimonials" 
      aria-labelledby="testimonials-heading" 
      className="py-24 bg-surface-light text-text-dark border-t border-text-dark/10"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl text-left mb-16">
          <p className="font-heading text-text-dark/40 text-xs uppercase tracking-widest mb-3">CLIENT SUCCESS LOG</p>
          <h2 id="testimonials-heading" className="font-heading text-3xl md:text-5xl font-bold tracking-tight">
            Trusted by the pioneers
          </h2>
        </div>

        {/* Testimonials List - Desktop: 4 columns, Mobile: Single column */}
        <ul role="list" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {testimonialsList.map((tm) => (
            <li 
              key={tm.id}
              className="bg-bg/5 border border-text-dark/10 rounded-2xl p-6 flex gap-4 items-stretch relative overflow-hidden transition-all duration-[var(--dur-micro)] hover:bg-bg/10"
            >
              {/* Left sidebar: Company name with vertical writing mode */}
              <div className="flex flex-col justify-between items-center border-r border-text-dark/10 pr-4 select-none shrink-0">
                <span 
                  className="font-heading text-[9px] tracking-widest text-text-dark/50 uppercase block font-black"
                  style={{ writingMode: 'vertical-rl' }}
                >
                  {tm.companyName}
                </span>
              </div>

              {/* Right main panel */}
              <div className="flex flex-col justify-between flex-1 min-w-0">
                <div>
                  {/* Top: Icon + Rating */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-1.5 bg-bg/5 rounded-lg text-text-dark">
                      {tm.logo}
                    </div>
                    {/* Accessible Rating star display */}
                    <div 
                      aria-label={`${tm.stars} out of 5 stars`} 
                      className="flex gap-0.5 text-accent-hover"
                    >
                      {Array.from({ length: tm.stars }).map((_, i) => (
                        <svg 
                          key={i} 
                          aria-hidden="true" 
                          className="w-3.5 h-3.5 fill-current" 
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>

                  {/* Headline */}
                  <h3 className="font-heading text-sm font-bold text-text-dark tracking-tight mb-2 leading-tight uppercase">
                    "{tm.headline}"
                  </h3>

                  {/* Body text */}
                  <p className="font-body text-xs md:text-sm text-text-dark/70 leading-relaxed">
                    {tm.body}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
