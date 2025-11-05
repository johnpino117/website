import './globals.css';

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type React from 'react';

import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { Particles } from '@/components/magicui/particles';
import { ThemeProvider } from '@/components/providers/theme-provider';
import {
  COMPANY_NAME,
  COMPANY_TAGLINE,
  COMPANY_FAVICON,
  DEFAULT_THEME,
} from '@/constants';
import { isNonEmptyString } from '@/lib/utils';
import { cn } from '../lib/utils';
const fontSans = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
});

const fontHeading = Inter({
  variable: '--font-heading',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: COMPANY_NAME,
    template: `%s | ${COMPANY_NAME}`,
  },
  description: COMPANY_TAGLINE,
  keywords: ['keyword1', 'keyword2'],
  authors: [{ name: COMPANY_NAME }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yoursite.com',
    title: COMPANY_NAME,
    description: COMPANY_TAGLINE,
    siteName: COMPANY_NAME,
    images: [
      {
        url: 'https://yoursite.com/og-image.jpg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: COMPANY_NAME,
    description: COMPANY_TAGLINE,
    images: ['https://yoursite.com/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: isNonEmptyString(COMPANY_FAVICON) ? COMPANY_FAVICON : '/favicon.ico',
    apple: isNonEmptyString(COMPANY_FAVICON)
      ? COMPANY_FAVICON
      : '/apple-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          'relative min-h-screen font-sans antialiased',
          fontSans.variable,
          fontHeading.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme={DEFAULT_THEME}
          disableTransitionOnChange
          enableSystem={false}
          storageKey="theme"
        >
          <div className="pointer-events-none fixed inset-0 z-0 h-full w-full">
            <Particles
              ease={70}
              size={0.05}
              color="currentColor"
              quantity={100}
              staticity={40}
              className="h-full w-full text-foreground/10"
            />
          </div>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
