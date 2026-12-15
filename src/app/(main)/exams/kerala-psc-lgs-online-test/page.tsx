import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Alert, Box, Button, Chip, Container, Paper, Stack, Typography,
} from '@mui/material';

export const metadata: Metadata = {
  title: 'Kerala PSC LGS Preparation & Syllabus Guide | KPSC Master',
  description:
    'Last Grade Servants (LGS) and Company/Board/Corporation LGS preparation guide and subject-wise practice on KPSC Master.',
  alternates: { canonical: 'https://www.kpscmaster.in/exams/kerala-psc-lgs-online-test' },
};

export default function LgsPreparationPage() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 } }}>
      <Typography sx={{ color: 'text.secondary', fontSize: '0.85rem', mb: 1.5 }}>
        <Link href="/exams" style={{ color: 'inherit' }}>Exams</Link>
        {' · '}Evergreen Preparation
      </Typography>
      <Typography variant="h1" sx={{ fontWeight: 800, fontSize: { xs: '1.8rem', md: '2.4rem' }, lineHeight: 1.15, mb: 1.5 }}>
        Kerala PSC Last Grade Servants (LGS) Preparation
      </Typography>
      <Typography sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 2.5 }}>
        Evergreen preparation for Kerala PSC LGS and Company/Board/Corporation LGS (historical reference Cat. No. 423/2025).
      </Typography>

      <Alert severity="info" sx={{ borderRadius: '14px', mb: 3 }}>
        <strong>Verified Mock Availability Notice:</strong> A full-length verified LGS mock paper with an audited question pool is not currently enabled on this route. Practice by subject and topic below.
      </Alert>

      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 3 }}>
        <Chip label="SSLC / 7th Standard Level" sx={{ fontWeight: 800 }} />
        <Chip label="Company/Board LGS 423/2025 Ref" sx={{ fontWeight: 800 }} />
      </Stack>

      <Paper elevation={0} sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: '16px', mb: 3 }}>
        <Typography sx={{ fontWeight: 800, mb: 1 }}>Subject-wise Practice Areas</Typography>
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
          <Button href="/quiz?section=general-knowledge&limit=15" variant="contained" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '10px' }}>
            General Knowledge
          </Button>
          <Button href="/quiz?section=current-affairs&limit=15" variant="outlined" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '10px' }}>
            Current Affairs
          </Button>
          <Button href="/quiz?section=science&limit=15" variant="outlined" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '10px' }}>
            General Science & Public Health
          </Button>
          <Button href="/quiz?section=maths&limit=15" variant="outlined" sx={{ textTransform: 'none', fontWeight: 800, borderRadius: '10px' }}>
            Simple Arithmetic
          </Button>
        </Stack>
      </Paper>

      <Box>
        <Button href="/exams/company-board-lgs" variant="outlined" sx={{ mr: 1.5, textTransform: 'none', fontWeight: 700, borderRadius: '10px' }}>
          Company Board LGS Guide
        </Button>
        <Button href="/topics" variant="outlined" sx={{ textTransform: 'none', fontWeight: 700, borderRadius: '10px' }}>
          Browse Topics
        </Button>
      </Box>
    </Container>
  );
}
