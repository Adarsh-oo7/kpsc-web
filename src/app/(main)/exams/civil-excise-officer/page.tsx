import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Box, Button, Chip, Container, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography,
} from '@mui/material';

export const metadata: Metadata = {
  title: 'Civil Excise Officer (CEO) Kerala PSC Mock Test & Syllabus 2026–2027',
  description:
    'Free Kerala PSC Civil Excise Officer (CEO) online mock tests 2026–2027. Practice Abkari Act special topics, GK, Current Affairs, Arithmetic, English & Malayalam with instant explanations.',
  keywords: [
    'civil excise officer kerala psc',
    'civil excise officer mock test',
    'kerala psc excise officer syllabus 2026',
    'abkari act kerala psc questions',
    'civil excise officer previous year papers',
  ],
  alternates: { canonical: 'https://www.kpscmaster.in/exams/civil-excise-officer' },
  openGraph: {
    title: 'Civil Excise Officer (CEO) Kerala PSC Mock Test & Syllabus | KPSC Master',
    description: 'Practice Civil Excise Officer Kerala PSC mock tests with Abkari Act special topics & Malayalam explanations.',
    url: 'https://www.kpscmaster.in/exams/civil-excise-officer',
    images: [{ url: '/KPSC MASTER.png', width: 1200, height: 630, alt: 'Civil Excise Officer Kerala PSC Mock Test' }],
  },
};

const SECTIONS = [
  ['General Knowledge', 'general-knowledge', 40],
  ['Special Topics (Abkari Act, NDPS Act & Excise Rules)', 'constitution-and-polity', 20],
  ['Current Affairs', 'current-affairs', 10],
  ['Simple Arithmetic & Mental Ability', 'maths', 10],
  ['General English', 'english', 10],
  ['Regional Language (Malayalam)', 'malayalam', 10],
] as const;

const RELATED = [
  { label: 'Civil Police Officer (CPO)', href: '/exams/civil-police-officer-cpo' },
  { label: 'Beat Forest Officer (BFO)', href: '/exams/beat-forest-officer' },
  { label: 'Sub Inspector (SI)', href: '/exams/sub-inspector-kerala-psc' },
  { label: 'Company Board LGS', href: '/exams/company-board-lgs' },
  { label: 'All Kerala PSC Exams', href: '/exams' },
];

export default function CivilExciseOfficerPage() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <Typography sx={{ color: 'text.secondary', fontSize: '0.85rem', mb: 1.5 }}>
        <Link href="/exams" style={{ color: 'inherit' }}>Exams</Link>
        {' · '}Plus Two Level Excise Service
      </Typography>
      <Typography variant="h1" sx={{ fontWeight: 800, fontSize: { xs: '1.8rem', md: '2.4rem' }, lineHeight: 1.15, mb: 1.5 }}>
        Civil Excise Officer (CEO) — Kerala PSC
      </Typography>
      <Typography sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 2 }}>
        Practice Kerala PSC Civil Excise Officer 2026–2027 mock tests with instant scorecards, Abkari & NDPS Act special topic questions, and AI Malayalam explanations.
      </Typography>
      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 2.5 }}>
        <Chip label="Plus Two level" sx={{ fontWeight: 800 }} />
        <Chip label="100 marks" sx={{ fontWeight: 800 }} />
        <Chip label="75 minutes" sx={{ fontWeight: 800 }} />
      </Stack>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mb: 3 }}>
        <Button href="/quiz?section=general-knowledge&limit=20" variant="contained" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '12px' }}>
          Start Civil Excise Mock Test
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
