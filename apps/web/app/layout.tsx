import type { Metadata, Viewport } from 'next';
import './globals.css';
import Providers from './providers';

export const metadata: Metadata = {
  title: 'Compilify — Modern Online Code Compiler & IDE',
  description: 'Write, compile, and run code in Python, JavaScript, TypeScript, C, C++, and Java. A modern, blazing-fast online IDE with real-time output.',
  keywords: ['online compiler', 'code editor', 'IDE', 'Python', 'JavaScript', 'C++', 'Java'],
  authors: [{ name: 'Compilify' }],
};

export const viewport: Viewport = {
  themeColor: '#0a0e1a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-surface-1 text-text-primary antialiased h-screen overflow-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
