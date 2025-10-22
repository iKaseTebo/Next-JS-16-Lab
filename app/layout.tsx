import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { AppProviders } from './providers';
import { MainNav } from '@/components/navigation/main-nav';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

// Metadata drives SEO and social previews; the template lets lesson pages override the title.
export const metadata: Metadata = {
  title: {
    default: 'Next 16 Lab',
    template: '%s - Next 16 Lab',
  },
  description:
    'A hands-on curriculum that demonstrates the full Next.js 16 feature set with real examples, Clerk auth, and guided explanations.',
  keywords: ['Next.js 16', 'training', 'Clerk', 'server actions', 'proxy'],
  openGraph: {
    title: 'Next 16 Lab',
    description: 'Explore Next.js 16 features through annotated examples.',
    url: 'https://next-16-lab.local',
    siteName: 'Next 16 Lab',
    images: [
      {
        url: '/og/next-16-lab.png',
        width: 1200,
        height: 630,
        alt: 'Next 16 Lab cover image',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

// Giving the browser a theme color helps PWA installs and matches brand styling.
export const viewport: Viewport = {
  themeColor: '#09090b',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-zinc-50 font-sans text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-50`}
      >
        {/* AppProviders keeps Clerk and our demo context alive across the entire tree. */}
        <AppProviders>
          <div className="flex min-h-screen flex-col">
            <div className="flex flex-1">
              {/* Sidebar navigation stays visible for quick lesson switching. */}
              <MainNav />
              <main className="flex-1 overflow-x-hidden">
                <div className="mx-auto w-full max-w-5xl px-6 pb-16 pt-10">{children}</div>
              </main>
            </div>
            <footer className="border-t border-zinc-200 bg-white/70 py-6 text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
              <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 sm:flex-row sm:items-center sm:justify-between">
                <p>Built for developers who want to master Next.js 16.</p>
                <p>
                  Ready for Vercel deployment -{' '}
                  <a
                    href="https://nextjs.org/docs"
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-zinc-700 underline decoration-dotted underline-offset-4 dark:text-zinc-200"
                  >
                    Read the official docs
                  </a>
                </p>
              </div>
            </footer>
          </div>
        </AppProviders>
      </body>
    </html>
  );
}

