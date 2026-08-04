import type { Metadata } from 'next';
import './globals.css';
import Providers from './providers';

export const metadata: Metadata = {
  title: 'Compilify | Modern Online Compiler',
  description: 'A modern, lightweight, secure, and responsive online code compiler inspired by Programiz.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-dark-bg text-gray-100 antialiased h-screen overflow-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
