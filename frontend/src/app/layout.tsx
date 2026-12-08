import type { Metadata } from 'next';
import { Inter, Fira_Code } from 'next/font/google';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './globals.css';
import BootstrapClient from '@/components/BootstrapClient';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-fira-code',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ankit Tripathi | Full-Stack Software Engineer & System Architect',
  description:
    'Production-Ready Developer Portfolio & Real-Time Analytics Platform built with Next.js, FastAPI, and PostgreSQL.',
  keywords: ['Full-Stack', 'FastAPI', 'Next.js', 'PostgreSQL', 'Software Engineer', 'System Architect'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${firaCode.variable}`}>
      <body className="d-flex flex-column min-vh-100">
        <BootstrapClient />
        {children}
      </body>
    </html>
  );
}

