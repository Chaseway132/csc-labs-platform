import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import Providers from '@/components/Providers';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CSC Labs - Blockchain Transparency & Cybersecurity Solutions',
  description: 'Leading provider of blockchain transparency tools, cybersecurity services, and corporate training in Kenya.',
  keywords: 'blockchain, cybersecurity, VAPT, corporate training, Mwananchi DAO, Kenya',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}

