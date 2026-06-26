'use client';

import React from 'react';
import Accordion, { AccordionItemData } from '@/components/Accordion';

const faqItems: AccordionItemData[] = [
  {
    title: 'What is the Armory AI platform?',
    content: 'Armory AI is a high-performance, enterprise-grade AI automation platform designed to deploy autonomous, self-healing software agents that execute complex multi-step workflows with zero latency and industrial-grade security.',
  },
  {
    title: 'Who is this platform designed for?',
    content: 'It is built for senior developers, system architects, and enterprise operations managers who need to orchestrate complex data pipelines, legacy databases, APIs, and LLMs into highly reliable, stateful automation loops.',
  },
  {
    title: 'Does Armory AI provide pre-built agents?',
    content: 'Yes, we offer dozens of standard pre-configured templates for clinical record sorting, automated data sanitization, secure API log parsing, Slack/Discord webhooks, and ScyllaDB pathways that deploy in minutes.',
  },
  {
    title: 'How does it differ from a standard chatbot?',
    content: 'Standard chatbots are reactive, text-based conversational systems. Armory AI agents are stateful, proactive, and autonomous. They trigger database writes, branch conditionally, run parallel tool paths, and automatically self-heal on failures.',
  },
  {
    title: 'Can I use my own custom domain?',
    content: 'Absolutely. All webhooks, custom API pathways, and dashboard elements can be routed to your own enterprise domain with auto-renewing SSL certificates managed automatically by our micro-kernel.',
  },
  {
    title: 'Is there a limit to how many agents I can build?',
    content: 'There are no architectural limits to agent creation. Our Starter plan supports 3 active agents, Pro supports 15, and our Enterprise tier provides unlimited concurrent execution with dedicated serverless auto-scaling clusters.',
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-24 bg-surface-light text-text-dark border-t border-text-dark/10"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* Left: Heading & CTA */}
        <div className="lg:col-span-5 flex flex-col justify-between text-left h-full lg:sticky lg:top-28">
          <div>
            <p className="font-heading text-text-dark/40 text-xs uppercase tracking-widest mb-3">
              REFERENCE CENTER
            </p>
            <h2 id="faq-heading" className="font-heading text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Common inquiries
            </h2>
            <p className="font-body text-text-dark/60 text-sm md:text-base mb-8 max-w-md leading-relaxed">
              Have specific technical questions about deployment configurations, security clearance, or custom integrations? Talk to our engineering team.
            </p>
          </div>
          <a
            href="#contact"
            className="w-fit px-6 py-3.5 bg-text-dark text-surface-light hover:bg-text-dark/95 font-heading font-bold text-xs uppercase tracking-wider rounded-xl transition-colors duration-[var(--dur-micro)] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Contact us
          </a>
        </div>

        {/* Right: FAQ Accordion */}
        <div className="lg:col-span-7">
          <Accordion
            items={faqItems}
            className="border-t border-text-dark/10"
          />
        </div>

      </div>
    </section>
  );
}
