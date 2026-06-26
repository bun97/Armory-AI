'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';

interface NavLink {
  label: string;
  href: string;
  sectionId: string;
}

const navLinks: NavLink[] = [
  { label: 'AI Strategy', href: '#neural-pitch', sectionId: 'neural-pitch' },
  { label: 'Custom Agents', href: '#features', sectionId: 'features' },
  { label: 'Process Automation', href: '#tab-features', sectionId: 'tab-features' },
  { label: 'Data Intelligence', href: '#case-studies', sectionId: 'case-studies' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Trap/restore scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Focus the first menu link when mobile menu opens
  useEffect(() => {
    if (isOpen && mobileMenuRef.current) {
      const firstLink = mobileMenuRef.current.querySelector<HTMLElement>('a, button');
      firstLink?.focus();
    }
  }, [isOpen]);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.sectionId);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { root: null, rootMargin: '0px', threshold: 0.5 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const closeMenu = useCallback(() => setIsOpen(false), []);

  return (
    <header className="fixed top-0 inset-x-0 bg-bg/95 backdrop-blur-md border-b border-text-muted/10 z-50">
      <nav aria-label="Main navigation" className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#hero"
          aria-label="Armory AI — go to homepage"
          className="flex items-center gap-2.5 focus:outline-none focus-visible:outline-2 focus-visible:outline-accent"
        >
          <svg
            className="w-8 h-8 text-accent shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
            <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-heading font-black tracking-tighter text-lg uppercase text-text-primary">
            Armory<span className="text-accent">AI</span>
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8 font-heading text-xs uppercase tracking-wider" role="list">
          {navLinks.map((link) => {
            const isActive = activeSection === link.sectionId;
            return (
              <li key={link.sectionId}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`text-text-muted hover:text-accent transition-colors duration-[var(--dur-micro)] focus:outline-none focus-visible:outline-2 focus-visible:outline-accent border-b-2 ${
                    isActive ? 'border-accent text-accent' : 'border-transparent'
                  } pb-1`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href="#pricing"
            className="px-5 py-2 bg-accent text-bg hover:bg-accent-hover font-heading font-bold text-xs uppercase tracking-wider rounded-lg transition-colors duration-[var(--dur-micro)] ease-[var(--ease-micro)] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Deploy
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsOpen((v) => !v)}
          className="block md:hidden text-text-muted hover:text-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-accent cursor-pointer p-2 rounded"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        ref={mobileMenuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed top-20 right-0 bottom-0 w-[280px] bg-bg border-l border-text-muted/10 p-8 shadow-2xl md:hidden z-40 transform transition-transform duration-[var(--dur-layout)] ease-[var(--ease-layout)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <ul className="flex flex-col gap-6 font-heading text-xs uppercase tracking-wider" role="list">
          {navLinks.map((link) => {
            const isActive = activeSection === link.sectionId;
            return (
              <li key={link.sectionId}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={isActive ? 'true' : undefined}
                  className={`block py-2 text-text-muted hover:text-accent focus:text-accent focus:outline-none transition-colors ${
                    isActive ? 'text-accent font-bold' : ''
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
          <li className="pt-6 border-t border-text-muted/10">
            <a
              href="#pricing"
              onClick={closeMenu}
              className="block text-center py-3 bg-accent text-bg font-heading font-bold rounded-lg uppercase tracking-widest hover:bg-accent-hover transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bg"
            >
              Deploy Agent
            </a>
          </li>
        </ul>
      </div>

      {/* Backdrop */}
      {isOpen && (
        <div
          onClick={closeMenu}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 md:hidden"
          aria-hidden="true"
        />
      )}
    </header>
  );
}
