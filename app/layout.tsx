import React from 'react';

export interface Metadata {
  title: string;
  description: string;
  keywords: string[];
  openGraph: {
    title: string;
    description: string;
    type: string;
    url: string;
    images: { url: string; width: number; height: number }[];
  };
  twitter: {
    card: string;
    title: string;
    description: string;
    images: string[];
  };
  robots: { index: boolean; follow: boolean };
  canonical: string;
}

export const metadata: Metadata = {
  title: 'Armory AI — Enterprise AI Automation Platform',
  description: 'Deploy custom AI agents and automate complex enterprise workflows. Built for scale.',
  keywords: ['AI automation', 'enterprise AI', 'custom agents', 'workflow automation', 'LLM platform'],
  openGraph: {
    title: 'Armory AI — Enterprise AI Automation Platform',
    description: 'Deploy custom AI agents and automate complex enterprise workflows. Built for scale.',
    type: 'website',
    url: 'https://yourdomain.vercel.app',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Armory AI — Enterprise AI Automation Platform',
    description: 'Deploy custom AI agents and automate complex enterprise workflows. Built for scale.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  canonical: 'https://yourdomain.vercel.app',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-bg text-text-primary antialiased flex flex-col" style={{ fontFamily: 'var(--font-body)' }}>
      {children}
    </div>
  );
}
