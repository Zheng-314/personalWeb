import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Personal - AI & Web Growth',
  description: 'Personal growth website documenting journey in AI products, web development, and project practice.',
  keywords: 'AI Product, Web Development, Personal Growth',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        <main className="min-h-screen">
          <Navigation />
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}