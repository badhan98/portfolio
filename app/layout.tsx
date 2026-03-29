import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Badhan Chowdhury | Web Developer',
  description: 'Web Developer skilled in PHP, MySQL, JavaScript, and frontend frameworks.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased selection:bg-white/20 selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
