import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Box, Button, Chip, Container, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography,
} from '@mui/material';

export const metadata: Metadata = {
  title: 'Civil Police Officer (CPO) Kerala PSC Mock Test & Syllabus 2026–2027',
  description:
    'Free Kerala PSC Civil Police Officer (CPO / Police Constable) mock tests 2026–2027. Practice General Knowledge (40 marks), Special Topics (20 marks), Current Affairs, Maths & English in Malayalam.',
  keywords: [
    'civil police officer kerala psc',
    'cpo mock test kerala psc',
    'police constable kerala psc 2026',
    'cpo 2027 mock test free',
    'kerala psc cpo syllabus',
    'cpo previous year question papers',
  ],
  alternates: { canonical: 'https://www.kpscmaster.in/exams/civil-police-officer-cpo' },
  openGraph: {
    title: 'Civil Police Officer (CPO) Kerala PSC Mock Test & Syllabus | KPSC Master',
    description: 'Practice free Kerala PSC CPO / Police Constable mock tests with Malayalam explanations.',
    url: 'https://www.kpscmaster.in/exams/civil-police-officer-cpo',
    images: [{ url: '/KPSC MASTER.png', width: 1200, height: 630, alt: 'Civil Police Officer Kerala PSC Mock Test' }],
  },
};

const SECTIONS = [
  ['Part I: General Knowledge (History, Geography, Kerala Renaissance)', 'general-knowledge', 40],
  ['Part II: Current Affairs', 'current-affairs', 10],
  ['Part III: Simple Arithmetic & Mental Ability', 'maths', 10],
  ['Part IV: General English', 'english', 10],
  ['Part V: Regional Language (Malayalam)', 'malayalam', 10],
  ['Part VI: Special Topics (Constitution, IPC/BNS, Police Acts)', 'constitution-and-polity', 20],
] as const;

const RELATED = [
  { label: 'Sub Inspector (SI)', href: '/exams/sub-inspector-kerala-psc' },
  { label: 'Beat Forest Officer (BFO)', href: '/exams/beat-forest-officer' },
  { label: 'Civil Excise Officer', href: '/exams/civil-excise-officer' },
  { label: 'Fire & Rescue Officer', href: '/exams/fire-and-rescue' },
  { label: 'All Kerala PSC Exams', href: '/exams' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is the qualification and exam pattern for Kerala PSC CPO?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Civil Police Officer (CPO) is a Plus Two level exam of 100 marks in 75 minutes, including 40 marks GK, 20 marks Special Topics, and 10 marks each for Current Affairs, Maths, English, and Malayalam.',
      },
    },
  ],
};

export default function CivilPoliceOfficerPage() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Typography sx={{ color: 'text.secondary', fontSize: '0.85rem', mb: 1.5 }}>
        <Link href="/exams" style={{ color: 'inherit' }}>Exams</Link>
        {' · '}Plus Two Level Uniformed Services
      </Typography>
      <Typography variant="h1" sx={{ fontWeight: 800, fontSize: { xs: '1.8rem', md: '2.4rem' }, lineHeight: 1.15, mb: 1.5 }}>
        Civil Police Officer (CPO / Police Constable)
      </Typography>
      <Typography sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 2 }}>
        Practice Kerala PSC Civil Police Officer (CPO) 2026–2027 mock tests with instant scorecards and AI-powered Malayalam explanations. 100 marks, 75 minutes, -0.33 negative marking.
      </Typography>
      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 2.5 }}>
        <Chip label="Plus Two level" sx={{ fontWeight: 800 }} />
        <Chip label="100 marks" sx={{ fontWeight: 800 }} />
        <Chip label="75 minutes" sx={{ fontWeight: 800 }} />
      </Stack>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mb: 3 }}>
        <Button href="/quiz?section=general-knowledge&limit=20" variant="contained" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '12px' }}>
          Start Free CPO Mock Test
        </Button>
        <Button href="/previous-papers" variant="outlined" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '12px' }}>
          Previous Year Papers
        </Button>
      </Stack>

      <Paper elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '16px', overflow: 'hidden' }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 800 }}>Subject</TableCell>
              <TableCell align="right" sx={{ fontWeight: 800 }}>Marks</TableCell>
              <TableCell align="right" sx={{ fontWeight: 800 }}>Practice</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {SECTIONS.map(([title, key, marks]) => (
              <TableRow key={title}>
                <TableCell>{title}</TableCell>
                <TableCell align="right">{marks}</TableCell>
                <TableCell align="right">
                  <Link href={`/quiz?section=${key}&limit=15`}>15 questions</Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      <Box sx={{ mt: 3.5 }}>
        <Typography sx={{ fontWeight: 800, mb: 1 }}>Related Kerala PSC Exams</Typography>
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
          {RELATED.map((item) => (
            <Button key={item.href} component={Link} href={item.href} variant="outlined" size="small" sx={{ textTransform: 'none', fontWeight: 700, borderRadius: '10px' }}>
              {item.label}
            </Button>
          ))}
        </Stack>
      </Box>
    </Container>
  );
}
