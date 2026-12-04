import { LegalDocument } from '../routes/types';

type LegalSection = { heading: string; body: string };

export const LEGAL_DOCUMENTS: Record<
  LegalDocument,
  { title: string; updatedAt: string; sections: LegalSection[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    updatedAt: '2026-10-01',
    sections: [
      {
        heading: 'What we collect',
        body: 'Account details, the listings you post, photos, approximate location and the messages you send through SAWI.',
      },
      {
        heading: 'How we use it',
        body: 'To show your listings, connect buyers and sellers, keep the community safe and improve the app.',
      },
      {
        heading: 'Your choices',
        body: 'You can edit your profile, export your data or delete your account at any time from Settings.',
      },
    ],
  },
  terms: {
    title: 'Terms Of Service',
    updatedAt: '2026-10-01',
    sections: [
      {
        heading: 'Keep it safe',
        body: 'No prohibited, illegal or counterfeit items. No scams, spam or misleading listings.',
      },
      {
        heading: 'How reports work',
        body: 'Reports are reviewed by our team. Listings that break the rules are removed and repeat offenders are banned.',
      },
      {
        heading: 'Meeting up',
        body: 'Meet in a public place, check the item before paying and never send money in advance.',
      },
    ],
  },
};
