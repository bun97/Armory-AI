'use client';

import React, { useRef, useEffect } from 'react';
import { computePrice, Currency, Billing, Tier } from '@/lib/pricingMatrix';

export default function Pricing() {
  const billingRef = useRef<Billing>('monthly');
  const currencyRef = useRef<Currency>('INR');

  // One ref per price display span — 3 tiers
  const priceRefs = useRef<Record<Tier, HTMLSpanElement | null>>({
    starter: null,
    pro: null,
    enterprise: null,
  });

  const monthlyBtnRef = useRef<HTMLButtonElement | null>(null);
  const annualBtnRef = useRef<HTMLButtonElement | null>(null);

  function updatePrices() {
    const billing = billingRef.current;
    const currency = currencyRef.current;

    (Object.keys(priceRefs.current) as Tier[]).forEach((tier) => {
      const el = priceRefs.current[tier];
      if (el) {
        // Trigger price swap micro-animation (no layout thrashing, batched read/write)
        el.style.transition = 'none';
        el.style.transform = 'scale(0.85)';
        el.style.opacity = '0';

        requestAnimationFrame(() => {
          el.textContent = computePrice(tier, currency, billing);
          // Trigger layout recalculation for transition
          void el.offsetHeight; 
          el.style.transition = 'transform 120ms var(--ease-micro), opacity 120ms var(--ease-micro)';
          el.style.transform = 'scale(1)';
          el.style.opacity = '1';
        });
      }
    });
  }

  function handleBillingChange(value: Billing) {
    if (billingRef.current === value) return;
    billingRef.current = value;
    updatePrices();

    // Directly update DOM styling and ARIA attributes for the billing toggle buttons
    if (monthlyBtnRef.current && annualBtnRef.current) {
      const isMonthly = value === 'monthly';
      monthlyBtnRef.current.setAttribute('aria-checked', isMonthly ? 'true' : 'false');
      annualBtnRef.current.setAttribute('aria-checked', isMonthly ? 'false' : 'true');

      if (isMonthly) {
        monthlyBtnRef.current.className = "relative px-6 py-2.5 font-heading text-xs uppercase tracking-wider rounded-full transition-all duration-[var(--dur-micro)] ease-[var(--ease-micro)] bg-accent text-bg font-bold shadow-[0_2px_10px_rgba(255,200,1,0.2)]";
        annualBtnRef.current.className = "relative px-6 py-2.5 font-heading text-xs uppercase tracking-wider rounded-full transition-all duration-[var(--dur-micro)] ease-[var(--ease-micro)] text-text-muted hover:text-text-primary bg-transparent";
      } else {
        monthlyBtnRef.current.className = "relative px-6 py-2.5 font-heading text-xs uppercase tracking-wider rounded-full transition-all duration-[var(--dur-micro)] ease-[var(--ease-micro)] text-text-muted hover:text-text-primary bg-transparent";
        annualBtnRef.current.className = "relative px-6 py-2.5 font-heading text-xs uppercase tracking-wider rounded-full transition-all duration-[var(--dur-micro)] ease-[var(--ease-micro)] bg-accent text-bg font-bold shadow-[0_2px_10px_rgba(255,200,1,0.2)]";
      }
    }
  }

  function handleCurrencyChange(value: Currency) {
    if (currencyRef.current === value) return;
    currencyRef.current = value;
    updatePrices();
  }

  // Populate initial pricing values on load
  useEffect(() => {
    updatePrices();
  }, []);

  return (
    <section 
      id="pricing" 
      aria-labelledby="pricing-heading" 
      className="py-24 bg-bg text-text-primary border-t border-text-muted/10 relative overflow-hidden"
    >
      {/* Decorative ambient background element */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-surface/20 rounded-full filter blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-heading text-accent text-xs uppercase tracking-widest mb-3">FLEXIBLE SAAS PLAN MATRIX</p>
          <h2 id="pricing-heading" className="font-heading text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Scale seamlessly, pay predictably
          </h2>
          <p className="font-body text-text-muted/80 text-sm md:text-base">
            Configure your pricing based on your region and preferred billing frequency. No hidden surcharges.
          </p>
        </div>

        {/* Pricing Controls Wrapper */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          {/* Billing Toggle (ARIA group & radio pattern) */}
          <div 
            role="radiogroup" 
            aria-label="Billing cycle"
            className="inline-flex p-1.5 bg-surface rounded-full border border-text-muted/10"
          >
            <button 
              ref={monthlyBtnRef}
              role="radio"
              aria-checked="true"
              onClick={() => handleBillingChange('monthly')}
              className="relative px-6 py-2.5 font-heading text-xs uppercase tracking-wider rounded-full transition-all duration-[var(--dur-micro)] ease-[var(--ease-micro)] bg-accent text-bg font-bold shadow-[0_2px_10px_rgba(255,200,1,0.2)]"
            >
              Monthly
            </button>
            <button 
              ref={annualBtnRef}
              role="radio"
              aria-checked="false"
              onClick={() => handleBillingChange('annual')}
              className="relative px-6 py-2.5 font-heading text-xs uppercase tracking-wider rounded-full transition-all duration-[var(--dur-micro)] ease-[var(--ease-micro)] text-text-muted hover:text-text-primary bg-transparent"
            >
              Annual
              <span className="ml-1.5 px-2 py-0.5 bg-accent-hover text-bg font-heading text-[9px] font-bold rounded-full uppercase tracking-normal">
                Save 20%
              </span>
            </button>
          </div>

          {/* Currency Switcher */}
          <div className="flex items-center gap-2 bg-surface px-4 py-2 rounded-full border border-text-muted/10">
            <label htmlFor="currency-select" className="sr-only">
              Select currency
            </label>
            <span className="font-heading text-[10px] text-text-muted uppercase tracking-wider mr-1">Currency:</span>
            <select 
              id="currency-select"
              onChange={(e) => handleCurrencyChange(e.target.value as Currency)}
              defaultValue="INR"
              className="bg-transparent font-heading text-xs text-accent font-bold outline-none cursor-pointer pr-2"
            >
              <option value="INR" className="bg-surface text-text-primary">₹ INR</option>
              <option value="USD" className="bg-surface text-text-primary">$ USD</option>
              <option value="EUR" className="bg-surface text-text-primary">€ EUR</option>
            </select>
          </div>
        </div>

        {/* Pricing Cards List */}
        <ul role="list" className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {/* Starter Plan */}
          <li className="bg-surface/40 border border-text-muted/10 rounded-3xl p-8 flex flex-col justify-between transition-all duration-[var(--dur-layout)] hover:-translate-y-1 hover:border-text-muted/30">
            <div>
              <div className="mb-6">
                <h3 className="font-heading text-lg font-bold text-text-primary uppercase tracking-wider">Starter</h3>
                <p className="font-body text-xs text-text-muted/60 mt-1">Perfect for local development and minor scripts</p>
              </div>

              <div className="mb-8 flex items-baseline">
                <span 
                  ref={(el) => { priceRefs.current.starter = el }}
                  aria-live="polite"
                  aria-label="Starter plan price"
                  className="text-4xl md:text-5xl font-bold font-heading text-text-primary"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {computePrice('starter', 'INR', 'monthly')}
                </span>
                <span className="font-heading text-xs text-text-muted/50 ml-2">/ month</span>
              </div>

              <ul role="list" className="border-t border-text-muted/10 pt-6 space-y-4 mb-8">
                <li className="flex items-start gap-3 text-xs md:text-sm text-text-muted/80">
                  <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>3 Active Custom AI Agents</span>
                </li>
                <li className="flex items-start gap-3 text-xs md:text-sm text-text-muted/80">
                  <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>10,000 runs per month</span>
                </li>
                <li className="flex items-start gap-3 text-xs md:text-sm text-text-muted/80">
                  <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>14-day data log retention</span>
                </li>
                <li className="flex items-start gap-3 text-xs md:text-sm text-text-muted/80">
                  <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Community Support forum access</span>
                </li>
              </ul>
            </div>
            
            <a 
              href="#contact" 
              className="w-full text-center py-3.5 px-6 font-heading text-xs uppercase tracking-wider rounded-xl border border-text-muted/20 text-text-primary hover:border-accent hover:text-accent bg-transparent transition-all duration-[var(--dur-micro)]"
            >
              Get Started
            </a>
          </li>

          {/* Pro Plan (Most Popular) */}
          <li className="bg-surface border-2 border-accent rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-[var(--dur-layout)] hover:-translate-y-1 shadow-[0_10px_40px_rgba(255,200,1,0.06)]">
            {/* Badge */}
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-bg font-heading text-[10px] font-black tracking-wider uppercase rounded-full shadow-md">
              Most Popular
            </span>

            <div>
              <div className="mb-6">
                <h3 className="font-heading text-lg font-bold text-text-primary uppercase tracking-wider">Pro</h3>
                <p className="font-body text-xs text-text-muted/60 mt-1">For production agents & high-volume pipelines</p>
              </div>

              <div className="mb-8 flex items-baseline">
                <span 
                  ref={(el) => { priceRefs.current.pro = el }}
                  aria-live="polite"
                  aria-label="Pro plan price"
                  className="text-4xl md:text-5xl font-bold font-heading text-accent"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {computePrice('pro', 'INR', 'monthly')}
                </span>
                <span className="font-heading text-xs text-text-muted/50 ml-2">/ month</span>
              </div>

              <ul role="list" className="border-t border-text-muted/10 pt-6 space-y-4 mb-8">
                <li className="flex items-start gap-3 text-xs md:text-sm text-text-primary">
                  <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-medium">15 Active Custom AI Agents</span>
                </li>
                <li className="flex items-start gap-3 text-xs md:text-sm text-text-primary">
                  <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-medium">100,000 runs per month</span>
                </li>
                <li className="flex items-start gap-3 text-xs md:text-sm text-text-primary">
                  <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-medium">90-day data log retention</span>
                </li>
                <li className="flex items-start gap-3 text-xs md:text-sm text-text-primary">
                  <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-medium">Priority Email & Discord Support</span>
                </li>
                <li className="flex items-start gap-3 text-xs md:text-sm text-text-primary">
                  <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-medium">Custom API & Webhook Integrations</span>
                </li>
              </ul>
            </div>
            
            <a 
              href="#contact" 
              className="w-full text-center py-3.5 px-6 font-heading text-xs uppercase tracking-wider rounded-xl bg-accent text-bg font-bold shadow-[0_4px_20px_rgba(255,200,1,0.25)] hover:bg-accent-hover hover:shadow-[0_4px_30px_rgba(255,153,50,0.3)] transition-all duration-[var(--dur-micro)]"
            >
              Get Started
            </a>
          </li>

          {/* Enterprise Plan */}
          <li className="bg-surface/40 border border-text-muted/10 rounded-3xl p-8 flex flex-col justify-between transition-all duration-[var(--dur-layout)] hover:-translate-y-1 hover:border-text-muted/30">
            <div>
              <div className="mb-6">
                <h3 className="font-heading text-lg font-bold text-text-primary uppercase tracking-wider">Enterprise</h3>
                <p className="font-body text-xs text-text-muted/60 mt-1">For multi-region clusters & compliance layers</p>
              </div>

              <div className="mb-8 flex items-baseline">
                <span 
                  ref={(el) => { priceRefs.current.enterprise = el }}
                  aria-live="polite"
                  aria-label="Enterprise plan price"
                  className="text-4xl md:text-5xl font-bold font-heading text-text-primary"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {computePrice('enterprise', 'INR', 'monthly')}
                </span>
                <span className="font-heading text-xs text-text-muted/50 ml-2">/ month</span>
              </div>

              <ul role="list" className="border-t border-text-muted/10 pt-6 space-y-4 mb-8">
                <li className="flex items-start gap-3 text-xs md:text-sm text-text-muted/80">
                  <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Infinite Active AI Agents</span>
                </li>
                <li className="flex items-start gap-3 text-xs md:text-sm text-text-muted/80">
                  <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Unlimited runs (Serverless Auto-scale)</span>
                </li>
                <li className="flex items-start gap-3 text-xs md:text-sm text-text-muted/80">
                  <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Infinite data log retention & SOC2 export</span>
                </li>
                <li className="flex items-start gap-3 text-xs md:text-sm text-text-muted/80">
                  <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>24/7 Dedicated Technical Account Manager</span>
                </li>
                <li className="flex items-start gap-3 text-xs md:text-sm text-text-muted/80">
                  <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Full-stack SSO/SAML & RBAC integrations</span>
                </li>
              </ul>
            </div>
            
            <a 
              href="#contact" 
              className="w-full text-center py-3.5 px-6 font-heading text-xs uppercase tracking-wider rounded-xl border border-text-muted/20 text-text-primary hover:border-accent hover:text-accent bg-transparent transition-all duration-[var(--dur-micro)]"
            >
              Contact Enterprise
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
