import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'OdissAI — AI Travel Planner',
  description: 'Your AI-powered travel companion. Plan, book, and manage trips with intelligent suggestions.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}
