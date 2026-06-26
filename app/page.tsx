import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/sections/Hero';
import NeuralPitch from '@/sections/NeuralPitch';
import InteractiveDemo from '@/sections/InteractiveDemo';
import CaseStudies from '@/sections/CaseStudies';
import Features from '@/sections/Features';
import TabFeatures from '@/sections/TabFeatures';
import Pricing from '@/sections/Pricing';
import Testimonials from '@/sections/Testimonials';
import FAQ from '@/sections/FAQ';
import Footer from '@/sections/Footer';

export default function Page() {
  return (
    <>
      {/* Skip-to-content link for keyboard/screen reader users */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1 w-full flex flex-col">
        <Hero />
        <NeuralPitch />
        <InteractiveDemo />
        <Features />
        <TabFeatures />
        <CaseStudies />
        <Pricing />
        <Testimonials />
        <FAQ />
      </main>

      <Footer />
    </>
  );
}
