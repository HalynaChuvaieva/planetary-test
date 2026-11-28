import type { Metadata } from 'next';
import StoreProvider from '@/store/StoreProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'Solar System | Planetary Positions',
  description: 'Interactive Solar System with real-time planetary positions',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body className="bg-slate-950 text-white antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}