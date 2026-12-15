import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Alert, Box, Button, Chip, Container, Paper, Stack, Typography,
} from '@mui/material';

export const metadata: Metadata = {
  title: 'Kerala PSC Degree Level Preliminary Preparation | KPSC Master',
  description:
    'Evergreen Degree Level Preliminary preparation hub for Kerala PSC. Practice core subjects and explore upcoming Degree Level Main exams.',
  alternates: { canonical: 'https://www.kpscmaster.in/exams/kerala-psc-degree-level-online-test' },
};

export default function DegreeLevelPreparationPage() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <Typography sx={{ color: 'text.secondary', fontSize: '0.85rem', mb: 1.5 }}>
        <Link href="/exams" style={{ color: 'inherit' }}>Exams</Link>
        {' · '}Evergreen Category
      </Typography>
      <Typography variant="h1" sx={{ fontWeight: 800, fontSize: { xs: '1.8rem', md: '2.4rem' }, lineHeight: 1.15, mb: 1.5 }}>
        Kerala PSC Degree Level Preliminary Preparation
      </Typography>
      <Typography sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 2.5 }}>
        Degree Level Preliminary is an evergreen qualification category, not a single recruitment. For specific upcoming Main exams, check Junior Assistant / Clerk Main 382/2025 (19 Dec 2026) or Police SI Main 448/2025 (23 Jan 2027).
      </Typography>

      <Alert severity="info" sx={{ borderRadius: '14px', mb: 3 }}>
        <strong>Verified Mock Availability Notice:</strong> A full-length verified Degree Level Preliminary mock paper is not currently enabled on this route. Use subject-wise practice below or select a specific Degree Level Main guide.
      </Alert>

      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 3 }}>
        <Chip label="Degree Level Category" sx={{ fontWeight: 800 }} />
        <Chip label="Bilingual Practice" sx={{ fontWeight: 800 }} />
      </Stack>

      <Paper elevation={0} sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: '16px', mb: 3 }}>
        <Typography sx={{ fontWeight: 800, mb: 1 }}>Subject-wise Practice Areas</Typography>
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
          <Button href="/quiz?section=history&limit=15" variant="contained" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '10px' }}>
            History & Kerala Renaissance
          </Button>
          <Button href="/quiz?section=constitution-and-polity&limit=15" variant="outlined" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '10px' }}>
            Constitution & Polity
          </Button>
          <Button href="/quiz?section=maths&limit=15" variant="outlined" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '10px' }}>
            Maths & Mental Ability
          </Button>
          <Button href="/quiz?section=english&limit=15" variant="outlined" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '10px' }}>
            General English
          </Button>
        </Stack>
      </Paper>

      <Box>
        <Button href="/exams/sub-inspector-kerala-psc" variant="outlined" sx={{ mr: 1.5, textTransform: 'none', fontWeight: 700, borderRadius: '10px' }}>
          Police SI Guide
        </Button>
        <Button href="/exams/university-assistant" variant="outlined" sx={{ textTransform: 'none', fontWeight: 700, borderRadius: '10px' }}>
          University Assistant Guide
        </Button>
      </Box>
    </Container>
  );
}
