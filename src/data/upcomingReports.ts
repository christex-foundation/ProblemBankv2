import type { Sector, UrgencyKey } from '@/lib/enums';

interface UpcomingReport {
  id: string;
  title: string;
  summary: string;
  sector: Sector;
  urgency: UrgencyKey;
}

export const UPCOMING_REPORTS: UpcomingReport[] = [
  {
    id: 'ai-readiness-diagnostic',
    title: 'AI Readiness Diagnostic',
    summary:
      'Where Sierra Leone stands on AI adoption and what needs to change to put it to work.',
    sector: 'Infrastructure',
    urgency: 'critical',
  },
  {
    id: 'digital-identity',
    title: 'Digital Identity',
    summary:
      'How people in Sierra Leone could prove who they are online and choose what personal information they share.',
    sector: 'Infrastructure',
    urgency: 'critical',
  },
];
