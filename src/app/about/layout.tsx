import { Metadata } from 'next';
import { SITE } from '@/data/site';

const description = 'Meet Kelechi Alexander Ugoh, the creative technologist behind Thunderboy.';

export const metadata: Metadata = {
  title: 'About',
  description,
  alternates: { canonical: `${SITE.url}/about` },
  openGraph: {
    title: 'About — Kelechi Alexander Ugoh (Thunderboy)', description,
    url: `${SITE.url}/about`, siteName: SITE.name, type: 'website', locale: 'en_GB',
    images: [{ url: `${SITE.url}/brand/social/thunderboy-share.png`, width: 1200, height: 630, type: 'image/png', alt: 'Design it. Build it. Keep it safe. Thunderboy, with examples of recent work.' }],
  },
  twitter: {
    card: 'summary_large_image', title: 'About — Kelechi Alexander Ugoh (Thunderboy)', description,
    images: [{ url: `${SITE.url}/brand/social/thunderboy-share.png`, alt: 'Design it. Build it. Keep it safe. Thunderboy, with examples of recent work.' }],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
