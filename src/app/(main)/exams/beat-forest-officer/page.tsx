import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Box, Button, Chip, Container, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography,
} from '@mui/material';

export const metadata: Metadata = {
  title: 'Beat Forest Officer (BFO) Kerala PSC Mock Test & Syllabus 2026–2027',
  description:
    'Free Kerala PSC Beat Forest Officer (BFO) mock tests, Forest & Wildlife special topics (20 marks), GK, Maths, English & Malayalam practice with instant AI explanations.',
  keywords: [
    'beat forest officer kerala psc',
    'bfo mock test kerala psc',
    'beat forest officer syllabus 2026',
    'forest and wildlife kerala psc questions',
    'bfo previous year question papers',
  ],
  alternates: { canonical: 'https://www.kpscmaster.in/exams/beat-forest-officer' },
  openGraph: {
    title: 'Beat Forest Officer (BFO) Kerala PSC Mock Test & Syllabus | KPSC Master',
    description: 'Practice Beat Forest Officer (BFO) Kerala PSC mock tests with Forest & Wildlife special topics.',
    url: 'https://www.kpscmaster.in/exams/beat-forest-officer',
    images: [{ url: '/KPSC MASTER.png', width: 1200, height: 630, alt: 'Beat Forest Officer Kerala PSC Mock Test' }],
  },
};

const SECTIONS = [
  ['General Knowledge (Kerala & India)', 'general-knowledge', 40],
  ['Special Topics (Forest, Wildlife, Ecology & Acts)', 'science', 20],
  ['Current Affairs', 'current-affairs', 10],
  ['Simple Arithmetic & Mental Ability', 'maths', 10],
  ['General English', 'english', 10],
  ['Regional Language (Malayalam)', 'malayalam', 10],
] as const;

const RELATED = [
  { label: 'Civil Police Officer (CPO)', href: '/exams/civil-police-officer-cpo' },
  { label: 'Civil Excise Officer', href: '/exams/civil-excise-officer' },
  { label: 'Fire & Rescue Officer', href: '/exams/fire-and-rescue' },
  { label: 'Village Field Assistant (VFA)', href: '/exams/village-field-assistant' },
  { label: 'Browse Coaching Centres', href: '/institutes' },
];

export default function BeatForestOfficerPage() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <Typography sx={{ color: 'text.secondary', fontSize: '0.85rem', mb: 1.5 }}>
        <Link href="/exams" style={{ color: 'inherit' }}>Exams</Link>
        {' · '}Plus Two Level Forest Service
      </Typography>
      <Typography variant="h1" sx={{ fontWeight: 800, fontSize: { xs: '1.8rem', md: '2.4rem' }, lineHeight: 1.15, mb: 1.5 }}>
        Beat Forest Officer (BFO) — Kerala PSC
      </Typography>
      <Typography sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 2 }}>
        Prepare for Kerala PSC Beat Forest Officer (BFO) 2026–2027 with dedicated practice for Forest & Wildlife special topics (20 marks), General Knowledge, and Previous Year Papers.
      </Typography>
      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 2.5 }}>
        <Chip label="Plus Two level" sx={{ fontWeight: 800 }} />
        <Chip label="100 marks" sx={{ fontWeight: 800 }} />
        <Chip label="75 minutes" sx={{ fontWeight: 800 }} />
      </Stack>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mb: 3 }}>
        <Button href="/quiz?section=general-knowledge&limit=20" variant="contained" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '12px' }}>
          Start BFO Mock Test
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
