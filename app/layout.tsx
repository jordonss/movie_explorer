
import QueryProvider from '@/components/providers/QueryProvider';
import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/ui/Header';

export const metadata: Metadata = {
  title: 'Movie Explorer',
  description: 'Explore movies with TMDB API',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Header />
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}