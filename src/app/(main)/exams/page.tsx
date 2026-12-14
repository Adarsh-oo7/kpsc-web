import ExamsClient from './ExamsClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kerala PSC Mock Tests 2026–2027 — Free Online Practice for LDC, LGS, Degree Level, SI, CPO',
  description: "Attempt full-length Kerala PSC mock tests online with instant scorecard and Malayalam explanations. Practice LDC, LGS, Degree Level Prelims, University Assistant, Sub Inspector (SI), CPO, Beat Forest Officer, Fire & Rescue, and Previous Year Papers.",
  keywords: [
    'kerala psc mock test',
    'kerala psc mock test 2026',
    'kerala psc mock test 2027',
    'psc mock test malayalam',
    'kerala psc online exam practice',
    'ldc mock test',
    'lgs mock test',
    'degree level prelims mock test kerala psc',
    'university assistant mock test',
    'sub inspector mock test kerala psc',
    'civil police officer cpo mock test',
    'special branch assistant mock test',
    'civil excise officer mock test',
    'fire and rescue officer mock test',
    'beat forest officer mock test',
    'vfa mock test kerala psc',
    'company board lgs mock test',
  ],
  alternates: { canonical: 'https://www.kpscmaster.in/exams' },
  openGraph: {
    title: 'Kerala PSC Mock Tests 2026–2027 | KPSC Master',
    description: 'Full-length Kerala PSC online mock tests for LDC, LGS, Degree Level, SI, CPO & University Assistant with instant Malayalam explanations.',
    url: 'https://www.kpscmaster.in/exams',
    images: [{ url: '/KPSC MASTER.png', width: 1200, height: 630, alt: 'Kerala PSC Mock Tests' }],
  },
};

export default function Page() {
  return <ExamsClient />;
}