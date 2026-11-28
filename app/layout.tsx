import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Header from '../components/Header';
import faviconImage from '../lib/portfolio-favicon.webp';
import './globals.css';

/* ── Montenegrin Gothic One — headings & titles ── */
const montenegrin = localFont({
  src: '../lib/Montenegrin_Gothic_One/MontenegrinGothicOne-Regular.ttf',
  variable: '--font-montenegrin',
  display: 'swap',
  weight: '400',
});

/* ── Inter Variable — body text ── */
const inter = localFont({
  src: [
    {
      path: '../lib/Inter/Inter-VariableFont_opsz,wght.ttf',
      style: 'normal',
    },
    {
      path: '../lib/Inter/Inter-Italic-VariableFont_opsz,wght.ttf',
      style: 'italic',
    },
  ],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Biruh Tesfa | Full-Stack Developer',
  description:
    'Portfolio of Biruh Tesfa, a full-stack developer who builds fast, accessible web apps with React, Next.js, Node.js, and more.',
  keywords: ['full-stack developer', 'React', 'Next.js', 'TypeScript', 'portfolio'],
  authors: [{ name: 'Biruh Tesfa' }],
  icons: {
    icon: faviconImage.src,
  },
  openGraph: {
    title: 'Biruh Tesfa | Full-Stack Developer',
    description: 'Portfolio of Biruh Tesfa, a full-stack developer.',
    url: 'https://yoursite.com',
    siteName: 'Biruh Tesfa Portfolio',
    locale: 'en_US',
    type: 'website',
    images: ['/biruh-tesfa.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Biruh Tesfa | Full-Stack Developer',
    description: 'Portfolio of Biruh Tesfa, a full-stack developer.',
    images: ['/biruh-tesfa.jpg'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${montenegrin.variable} ${inter.variable}`}
    >
      <body className="bg-zinc-50 text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-50">
        <Header />
        {children}
      </body>
    </html>
  );
}
