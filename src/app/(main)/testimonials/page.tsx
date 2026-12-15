// app/(main)/testimonials/page.tsx

import type { Metadata } from 'next';
import TestimonialsClient from './TestimonialsClient';

export const metadata: Metadata = {
  title: 'Student Testimonials — Kerala PSC Preparation Stories',
  description:
    'Read preparation stories from Kerala PSC aspirants using KPSC Master for LDC, LGS, and Degree Level practice.',
  keywords: ['kerala psc testimonials', 'psc student reviews', 'kpsc master stories', 'kerala psc preparation'],
  alternates: { canonical: '/testimonials' },
  robots: { index: false, follow: true },
  openGraph: {
    title: 'Student Testimonials — Kerala PSC Preparation Stories',
    description: 'Preparation stories from Kerala PSC aspirants using KPSC Master.',
    url: 'https://www.kpscmaster.in/testimonials',
  },
};

export default function TestimonialsPage() {
  return <TestimonialsClient />;
}
