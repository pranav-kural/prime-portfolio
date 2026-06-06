import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pranav Kural',
  description: 'Software engineer at AWS. Distributed systems, GenAI tooling, full-stack apps.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
