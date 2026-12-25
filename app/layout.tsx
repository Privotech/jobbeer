import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/lib/ThemeContext';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'GlobalHire — Smart Global Job-Finding Platform',
  description:
    'Intelligent full-stack job matching platform connecting global candidates and employers with timezone-aware search, smart match scoring, and ATS pipeline.',
  openGraph: {
    title: 'GlobalHire — Smart Global Job-Finding Platform',
    description:
      'Intelligent full-stack job matching platform connecting global candidates and employers with timezone-aware search, smart match scoring, and ATS pipeline.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GlobalHire — Smart Global Job-Finding Platform',
    description:
      'Intelligent full-stack job matching platform connecting global candidates and employers with timezone-aware search, smart match scoring, and ATS pipeline.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="cobalt"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans bg-[#f8f9fb] text-neutral-900 antialiased min-h-screen selection:bg-blue-100 selection:text-blue-900"
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
