import type { Metadata } from 'next';
import { Anton, Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import './portfolio.css';
import { SessionProvider } from '@/components/providers/SessionProvider';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
});

const poster = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-poster',
});

export const metadata: Metadata = {
  icons: { icon: '/images/ink.svg' },
  title: 'Mohamad Reza Nurpadilah — Junior Fullstack Developer & Manual QA',
  description:
    'Portfolio Mohamad Reza Nurpadilah, Junior Fullstack Developer & Manual QA dari Kuningan, Indonesia.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={`${geist.variable} ${geistMono.variable} ${poster.variable} scroll-smooth`}>
      <body className="font-sans min-h-screen bg-white text-ink antialiased">
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
