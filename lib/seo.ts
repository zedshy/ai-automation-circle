import { Metadata } from 'next';

export const siteMetadata = {
  title: 'AI Automation Circle',
  description: 'High-quality tutorials + 2 weekly live streams. Join 2,000+ builders learning automation and AI—together.',
  url: 'https://ai-automation-circle.com',
  siteName: 'AI Automation Circle',
  locale: 'en_US',
  type: 'website',
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteMetadata.url),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  keywords: [
    'AI automation',
    'Make.com',
    'n8n',
    'Cursor',
    'Midjourney',
    'ChatGPT',
    'Claude',
    'automation workflows',
    'AI tools',
    'live streams',
    'tutorials',
  ],
  authors: [{ name: 'AI Automation Circle' }],
  creator: 'AI Automation Circle',
  openGraph: {
    type: 'website',
    locale: siteMetadata.locale,
    url: siteMetadata.url,
    title: siteMetadata.title,
    description: siteMetadata.description,
    siteName: siteMetadata.siteName,
    images: [
      {
        url: '/hero-banner.png',
        width: 1200,
        height: 630,
        alt: 'AI Automation Circle hero banner',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: ['/hero-banner.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

