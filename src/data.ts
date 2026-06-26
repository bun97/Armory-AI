/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CaseStudy {
  id: number;
  year: string;
  client: string;
  title: string;
  description: string;
  industry: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 1,
    year: '2026',
    client: 'Cigna Smart Health Systems',
    title: 'Revolutionizing patient care through predictive analytics',
    description: 'We customized and deployed private medical intelligence nodes that securely index patient diagnosis data, reducing administrative file processing latency by 85%.',
    industry: 'Healthcare'
  },
  {
    id: 2,
    year: '2025',
    client: 'Aetna Health Data Ecosystem',
    title: 'Automated member data management utilizing Secure Guard',
    description: 'Implemented isolated guardrails to scan, mask, and catalog medical records securely across decentralized insurance endpoints with zero PII leakage occurrences.',
    industry: 'Insurance'
  },
  {
    id: 3,
    year: '2025',
    client: 'Anthem Neural Care Network',
    title: 'Custom LLM automation for provider query matching',
    description: 'Compiled a dedicated visual workflow canvas that automates hospital-to-insurer claim routing checks, decreasing ticket queue processing times by 75%.',
    industry: 'Claims'
  }
];

export const TESTIMONIALS = [
  {
    quote: "Armory completely re-engineered our internal claims processing. Transitioning from raw emails to structured API-driven agent pipelines took us weeks, not months.",
    author: "Elena Rostova",
    role: "VP of Engineering, HealthNet Systems",
    rating: 5
  },
  {
    quote: "Our compliance audits used to require manual sample vetting. With Secure Guard running at the token level, we have a fully automated, continuous compliance shield.",
    author: "David Vance",
    role: "Chief Trust Officer, FinCorp Labs",
    rating: 5
  },
  {
    quote: "The ability to customize and scale model routing nodes on-demand has saved us over $250,000 in monthly inference costs while maintaining high-fidelity outputs.",
    author: "Sanjay Patel",
    role: "Lead Architect, Smart物流 Operations",
    rating: 5
  }
];

export const INTEGRATION_LOGOS = [
  { name: 'Gemini AI', category: 'LLM Model' },
  { name: 'Amazon AWS', category: 'Cloud Host' },
  { name: 'Microsoft Azure', category: 'Cloud Host' },
  { name: 'GitHub', category: 'Repository' },
  { name: 'Slack', category: 'Output Channel' },
  { name: 'Telegram', category: 'Output Channel' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'Pinecone Vector', category: 'Vector Store' },
  { name: 'Datadog Telemetry', category: 'Monitoring' },
  { name: 'Vercel Platform', category: 'Deploy Target' },
  { name: 'Clerk Identity', category: 'Security' },
  { name: 'Stripe Finance', category: 'Billing' }
];
