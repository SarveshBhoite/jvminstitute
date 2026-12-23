import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Agentic AI Course in Pune | PySpark, AI Agents & Cloud Pipelines',
  description: 'Master Agentic AI in Pune. Hands-on PySpark, Databricks, LangGraph, CrewAI, MCP, Autonomous Data Pipelines & 100% placement support at JVM Institute.',
  keywords: [
    'Agentic AI Course in Pune',
    'Agentic AI Data Engineering Classes Pune',
    'PySpark and AI Agents Training Pune',
    'AI Data Engineering Institute Pune',
    'LangGraph CrewAI MCP Course Pune',
    'JVM Institute Agentic AI Data Engineering'
  ],
  alternates: {
    canonical: 'https://jvminstitute.com/agentic-ai-course-in-pune',
  },
  openGraph: {
    title: 'Agentic AI Course in Pune | JVM Institute',
    description: 'Master PySpark, Databricks, LangGraph, CrewAI, MCP & Autonomous AI Data Pipelines with 100% placement support in Pune.',
    url: 'https://jvminstitute.com/agentic-ai-course-in-pune',
    siteName: 'JVM Institute',
    images: [
      {
        url: '/images/ai-agent-logo.png',
        width: 1200,
        height: 630,
        alt: 'Agentic AI Course in Pune - JVM Institute',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agentic AI Course in Pune | JVM Institute',
    description: 'Join top-rated Agentic AI training in Pune with 100% placement assistance.',
    images: ['/images/ai-agent-logo.png'],
  },
};

export default function AgenticAiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Course',
        name: 'Agentic AI Course in Pune',
        description: 'Advanced training program combining Agentic AI, PySpark, LangGraph, CrewAI, MCP, and autonomous data pipelines.',
        provider: {
          '@type': 'EducationalOrganization',
          name: 'JVM Institute',
          sameAs: 'https://jvminstitute.com',
          url: 'https://jvminstitute.com',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
