import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Best Kerala PSC Coaching Centres & Online Academies 2026–2027',
  description:
    'Discover top Kerala PSC coaching institutes and online academies. Join live batches, attend scheduled mock tests, access study notes, and track rank lists across all 14 districts of Kerala.',
  keywords: [
    'kerala psc coaching centre',
    'best psc coaching in kerala',
    'kerala psc online academy',
    'rankup psc academy',
    'psc coaching thiruvananthapuram',
    'psc coaching kochi ernakulam',
    'psc coaching kozhikode',
    'kerala psc batch mock test',
  ],
  alternates: { canonical: 'https://www.kpscmaster.in/institutes' },
  openGraph: {
    title: 'Best Kerala PSC Coaching Centres & Online Academies | KPSC Master',
    description:
      'Browse verified Kerala PSC coaching institutes, join batches, and attend scheduled online mock tests.',
    url: 'https://www.kpscmaster.in/institutes',
    images: [{ url: '/KPSC MASTER.png', width: 1200, height: 630, alt: 'Kerala PSC Coaching Centres' }],
  },
};

export default function InstitutesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
