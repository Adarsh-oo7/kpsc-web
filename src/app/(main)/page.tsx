import HomeClient from './HomeClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'KPSC Master — Free Kerala PSC Mock Tests 2026–2027 | LDC, LGS, Degree Level, SI, CPO',
  description: "Kerala's #1 free PSC prep platform — 47,000+ aspirants. Practice free Kerala PSC mock tests for 2026–2027 (LDC, LGS, Degree Level Prelims, SI, CPO, University Assistant, VFA), daily Malayalam current affairs, previous year question papers & live academy leaderboards.",
  keywords: [
    'kerala psc mock test free 2026',
    'kerala psc mock test 2027',
    'kerala psc daily quiz malayalam',
    'ldc mock test free online',
    'lgs mock test free malayalam',
    'kerala psc degree level prelims mock test',
    'sub inspector kerala psc mock test',
    'cpo civil police officer mock test',
    'university assistant mock test kerala psc',
    'company board lgs mock test',
    'village field assistant mock test',
    'kerala psc current affairs 2026',
    'kerala psc previous year question papers with answers',
    'psc mock test AI explanation Malayalam',
    'kerala psc coaching centres online',
    'thulasi psc exam preparation',
    'kerala psc rank list and cut off',
    'beat forest officer mock test',
    'fire and rescue officer mock test',
    'civil excise officer mock test',
  ],
  alternates: { canonical: 'https://www.kpscmaster.in' },
  openGraph: {
    title: 'KPSC Master — Free Kerala PSC Mock Tests 2026–2027 | LDC, LGS, Degree Level',
    description: "Kerala's #1 free PSC prep platform. Free mock tests for LDC, LGS, Degree Level, SI, CPO & VFA with AI Malayalam explanations, daily quiz & live leaderboards.",
    url: 'https://www.kpscmaster.in',
    images: [{ url: '/KPSC MASTER.png', width: 1200, height: 630, alt: 'KPSC Master — Free Kerala PSC Mock Tests 2026–2027' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KPSC Master — Free Kerala PSC Mock Tests 2026–2027 | AI Malayalam Explanations',
    description: "Free mock tests for LDC, LGS, Degree Level, SI, CPO, VFA & University Assistant. Kerala's #1 PSC prep platform.",
    images: ['/KPSC MASTER.png'],
  },
};

export default function Page() {
  return <HomeClient />;
}