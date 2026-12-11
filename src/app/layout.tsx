import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { LanguageProvider } from '@/context/language-context';

export const metadata: Metadata = {
  title: { default: 'UYAH-UKU | Every Grain Has A Story', template: '%s | UYAH-UKU' },
  description: 'Preserving the people, knowledge, and coastal culture behind traditional sea salt making in Bali.',
  metadataBase: new URL('https://example.org'),
  openGraph: {
    title: 'UYAH-UKU — Code, Community & The Sea',
    description: 'How technology can preserve traditional coastal livelihoods.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='en'>
      <body>
        <LanguageProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
