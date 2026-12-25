import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Job Openings in Pune | Data Engineering, AI & ML Careers | JVM Institute',
  description: 'Explore latest job openings in Data Engineering, AI Engineering, Agentic AI, Gen AI, and Machine Learning shared through JVM Institute Pune placement desk.',
  keywords: [
    'Data Engineering Jobs Pune',
    'AI Engineering Job Openings Pune',
    'Agentic AI Jobs India',
    'Machine Learning Jobs Pune',
    'JVM Institute Job Openings',
    'Tech Placements Pune'
  ],
  alternates: {
    canonical: 'https://jvminstitute.com/job-openings',
  },
  openGraph: {
    title: 'Job Openings | JVM Institute Pune',
    description: 'Browse curated Data Engineering, AI, ML, Gen AI & Agentic AI job openings for learners and alumni.',
    url: 'https://jvminstitute.com/job-openings',
    siteName: 'JVM Institute',
    locale: 'en_US',
    type: 'website',
  },
};

export default function JobOpeningsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
