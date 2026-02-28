import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'QuantFlow AI - AI-Powered Stock Market Analytics',
  description: 'Transform your trading with QuantFlow AI. Real-time market analytics, AI predictions, and professional trading tools for smarter investment decisions.',
  keywords: 'stock trading, AI trading, market analytics, portfolio management, quantitative trading',
};

import { PortfolioProvider } from '@/lib/portfolio-context';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <PortfolioProvider>
          {children}
        </PortfolioProvider>
      </body>
    </html>
  );
}
