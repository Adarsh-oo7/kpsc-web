import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kerala PSC Exam & District Coaching Directory | KPSC Master',
  description:
    'Browse Kerala PSC exam preparation guides and district-wise coaching resources across Kerala.',
  alternates: { canonical: 'https://www.kpscmaster.in/directory' },
  openGraph: {
    title: 'Kerala PSC Exam & District Coaching Directory | KPSC Master',
    description: 'Browse Kerala PSC exam preparation guides and district resources.',
    url: 'https://www.kpscmaster.in/directory',
  },
};

export default function DirectoryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
