import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Alert, Box, Button, Chip, Container, Paper, Stack, Typography,
} from '@mui/material';

export const metadata: Metadata = {
  title: 'Kerala PSC LDC Preparation & Syllabus Guide | KPSC Master',
  description:
    'Lower Division Clerk (LDC) preparation guide, syllabus overview, and subject-wise practice on KPSC Master. Verified-mock availability notice and previous paper guidance.',
  alternates: { canonical: 'https://www.kpscmaster.in/exams/kerala-psc-ldc-online-test' },
};

export default function LdcPreparationPage() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <Typography sx={{ color: 'text.secondary', fontSize: '0.85rem', mb: 1.5 }}>
        <Link href="/exams" style={{ color: 'inherit' }}>Exams</Link>
        {' · '}Evergreen Preparation
      </Typography>
      <Typography variant="h1" sx={{ fontWeight: 800, fontSize: { xs: '1.8rem', md: '2.4rem' }, lineHeight: 1.15, mb: 1.5 }}>
        Kerala PSC Lower Division Clerk (LDC) Preparation
      </Typography>
      <Typography sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 2.5 }}>
        Evergreen preparation hub for Kerala PSC LDC (distinct from individual employer recruitments such as L.D Clerk 182/2026 Travancore Sugars & Chemicals or Dec 19 Junior Assistant Main 382/2025).
      </Typography>

      <Alert severity="info" sx={{ borderRadius: '14px', mb: 3 }}>
        <strong>Verified Mock Availability Notice:</strong> A full-length verified LDC mock paper with an audited question pool is not currently enabled on this route. You can practice subject-wise and topic-wise questions below.
      </Alert>

      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 3 }}>
        <Chip label="10th / Plus Two Level" sx={{ fontWeight: 800 }} />
        <Chip label="Historical Ref: 503/2023" sx={{ fontWeight: 800 }} />
        <Chip label="Bilingual Practice" sx={{ fontWeight: 800 }} />
      </Stack>

      <Paper elevation={0} sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: '16px', mb: 3 }}>
        <Typography sx={{ fontWeight: 800, mb: 1 }}>Subject-wise Practice Areas</Typography>
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
          <Button href="/quiz?section=general-knowledge&limit=15" variant="contained" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '10px' }}>
            General Knowledge
          </Button>
          <Button href="/quiz?section=maths&limit=15" variant="outlined" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '10px' }}>
            Arithmetic & Mental Ability
          </Button>
          <Button href="/quiz?section=english&limit=15" variant="outlined" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '10px' }}>
            General English
          </Button>
          <Button href="/quiz?section=malayalam&limit=15" variant="outlined" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '10px' }}>
            Malayalam
          </Button>
        </Stack>
      </Paper>

      <Box>
        <Button href="/topics" variant="outlined" sx={{ mr: 1.5, textTransform: 'none', fontWeight: 700, borderRadius: '10px' }}>
          Topic-wise Practice
        </Button>
        <Button href="/previous-papers" variant="outlined" sx={{ textTransform: 'none', fontWeight: 700, borderRadius: '10px' }}>
          Previous Papers
        </Button>
      </Box>
    </Container>
  );
}
