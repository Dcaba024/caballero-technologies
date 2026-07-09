import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Caballero Technologies',
  description:
    'Caballero Technologies builds software, AI systems, automation tools, and digital products for the next generation of businesses.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
