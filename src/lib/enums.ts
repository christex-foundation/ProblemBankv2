// Problem Bank constants and enums.
// Mirrors the Technical Design and lives at the application layer so we can
// label, validate, and compute against the same source of truth.

export const SECTORS = [
  'Economy',
  'Health',
  'Education',
  'Agriculture',
  'Finance',
  'Logistics',
  'Energy',
  'Infrastructure',
  'Other',
] as const;
export type Sector = (typeof SECTORS)[number];

export const URGENCY_LABELS = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
} as const;
export type UrgencyKey = keyof typeof URGENCY_LABELS;
