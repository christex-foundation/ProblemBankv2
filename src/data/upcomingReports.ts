import type { Sector } from '@/lib/enums';

interface UpcomingReport {
  id: string;
  title: string;
  summary: string;
  sector: Sector;
  stage: string;
}

export const UPCOMING_REPORTS: UpcomingReport[] = [
  {
    id: 'ai-readiness',
    title: 'AI Readiness Report',
    summary:
      'A report on Sierra Leone’s readiness to adopt and use artificial intelligence.',
    sector: 'Other',
    stage: 'In review',
  },
];
