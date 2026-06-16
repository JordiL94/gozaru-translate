// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Gozaru Translate | Japanese Anime & Manga Slang Converter',
  description: 'Transform standard Japanese or English text into 5 distinct anime and manga archetypes including rough Delinquent street slang, Kyoto/Osaka Kansai-ben, and Feudal Samurai style.',
  keywords: ['Japanese dialect converter', 'Yakuwarigo translator', 'Kansai-ben slang', 'Anime speech styles', 'Learn Japanese manga'],
  openGraph: {
    title: 'Gozaru Translate | Japanese Pop Culture Subtext Engine',
    description: 'Instantly rewrite sentences into authentic Japanese media dialects.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="en">
      <body>{children}</body>
      </html>
  );
}