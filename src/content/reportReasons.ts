import { ReportReason } from '../types/report';

export const LISTING_REPORT_REASONS: ReportReason[] = [
  { id: 'prohibited', label: 'Prohibited or illegal item' },
  { id: 'scam', label: 'Scam or fraud' },
  { id: 'misleading', label: 'Misleading information' },
  { id: 'offensive', label: 'Offensive content' },
  { id: 'spam', label: 'Spam or duplicate listing' },
];

export const COMMENT_REPORT_REASONS: ReportReason[] = [
  { id: 'spam', label: 'Spam or promotion' },
  { id: 'harassment', label: 'Harassment or hate' },
  { id: 'scam', label: 'Scam or personal info' },
  { id: 'misleading', label: 'Misleading information' },
];
