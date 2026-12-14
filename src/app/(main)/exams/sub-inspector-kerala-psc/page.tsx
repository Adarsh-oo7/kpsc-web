import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Box, Button, Chip, Container, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography,
} from '@mui/material';

export const metadata: Metadata = {
  title: 'Sub Inspector (SI) Kerala PSC Mock Test & Syllabus 2026–2027',
  description:
    'Free Kerala PSC Sub Inspector of Police (SI) online mock tests, degree-level syllabus breakdown, previous year papers & Malayalam explanations. Practice GK (50 marks), Maths, English, Science & Legal topics.',
  keywords: [
    'sub inspector kerala psc',
    'kerala psc si mock test 2026',
    'kerala psc si mock test 2027',
    'sub inspector syllabus kerala psc',
    'si degree level mains kerala psc',
    'kerala police si previous question papers',
  ],
  alternates: { canonical: 'https://www.kpscmaster.in/exams/sub-inspector-kerala-psc' },
  openGraph: {
    title: 'Sub Inspector (SI) Kerala PSC Mock Test & Syllabus 2026–2027 | KPSC Master',
    description: 'Practice free Kerala PSC Sub Inspector (SI) mock tests with Malayalam explanations & full syllabus weightage.',
    url: 'https://www.kpscmaster.in/exams/sub-inspector-kerala-psc',
    images: [{ url: '/KPSC MASTER.png', width: 1200, height: 630, alt: 'Sub Inspector Kerala PSC Mock Test' }],
  },
};

const SECTIONS = [
  ['General Knowledge & Current Affairs', 'general-knowledge', 50],
  ['General Science', 'science', 10],
  ['Mental Ability & Logical Reasoning', 'mental-ability', 10],
  ['Quantitative Aptitude (Maths)', 'maths', 10],
  ['General English', 'english', 10],
  ['Regional Language (Malayalam)', 'malayalam', 5],
  ['Police & Legal Subjects (IPC/BNS, CrPC/BNSS, Constitution)', 'constitution-and-polity', 5],
] as const;

const RELATED = [
  { label: 'Civil Police Officer (CPO)', href: '/exams/civil-police-officer-cpo' },
  { label: 'Civil Excise Officer', href: '/exams/civil-excise-officer' },
  { label: 'Fire & Rescue Officer', href: '/exams/fire-and-rescue' },
  { label: 'University Assistant (Degree Level)', href: '/exams/university-assistant' },
  { label: 'Browse PSC Coaching Academies', href: '/institutes' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is the exam pattern for Kerala PSC Sub Inspector (SI)?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kerala PSC Sub Inspector (Degree Level) carries 100 marks for 75 minutes with +1 mark for each correct answer and -0.33 negative mark for each wrong answer.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which subjects have the highest marks in Kerala PSC SI?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'General Knowledge & Current Affairs carries 50 marks, followed by Science, Maths, Reasoning, and English at 10 marks each.',
      },
    },
  ],
};

export default function SubInspectorPage() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Typography sx={{ color: 'text.secondary', fontSize: '0.85rem', mb: 1.5 }}>
        <Link href="/exams" style={{ color: 'inherit' }}>Exams</Link>
        {' · '}Degree Level Uniformed Services
      </Typography>
      <Typography variant="h1" sx={{ fontWeight: 800, fontSize: { xs: '1.8rem', md: '2.4rem' }, lineHeight: 1.15, mb: 1.5 }}>
        Sub Inspector of Police (SI) — Kerala PSC
      </Typography>
      <Typography sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 2 }}>
        Prepare for Kerala PSC Sub Inspector (SI) 2026–2027 with subject-wise mock tests, previous year question papers, and AI Malayalam explanations. Exam pattern: 100 questions, 75 minutes, +1 / -0.33 negative marking.
      </Typography>
      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 2.5 }}>
        <Chip label="Degree level" sx={{ fontWeight: 800 }} />
        <Chip label="100 marks" sx={{ fontWeight: 800 }} />
        <Chip label="75 minutes" sx={{ fontWeight: 800 }} />
        <Chip label="+1 / -0.33 PSC Scheme" sx={{ fontWeight: 800 }} />
      </Stack>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mb: 3 }}>
        <Button href="/quiz?section=general-knowledge&limit=20" variant="contained" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '12px' }}>
          Start Free SI Mock Test
        </Button>
        <Button href="/previous-papers" variant="outlined" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '12px' }}>
          Previous Year Papers
        </Button>
        <Button href="/current-affairs" variant="outlined" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '12px' }}>
          Daily Current Affairs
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
        <Typography sx={{ fontWeight: 800, mb: 1 }}>Related Kerala PSC Exams & Academies</Typography>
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
