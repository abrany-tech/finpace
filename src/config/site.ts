export const SITE = {
  name: 'Finpace',
  title: 'AI-First Banking Software | Finpace',
  description:
    'AI-powered banking software technology platform. Embrace the advantages of AI/ML technology to build future-proof banking solutions with Finpace.',
  lang: 'en',
  url:
    (typeof process !== 'undefined' && process.env.SITE_URL) ||
    'https://www.finpace.tech',
  twitterHandle: '',
  socials: {} as Record<string, string>,
} as const;

export type SiteConfig = typeof SITE;
