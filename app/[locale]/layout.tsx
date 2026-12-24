import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { AuthProvider } from '@/lib/auth';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#020617',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';

  const title = isEn
    ? 'Akeon — Plan Around Your Mental Energy'
    : 'Akeon — Zihinsel Enerjine Göre Planla';
  const description = isEn
    ? 'AI-powered rhythm engine, circadian sleep & caffeine balance, and live focus rooms to build daily discipline.'
    : 'AI ritim motoru, sirkadiyen uyku ve kafein dengesi, canlı odak odalarıyla günlük disiplinini inşa et.';

  return {
    title: {
      default: title,
      template: '%s | Akeon',
    },
    description,
    metadataBase: new URL('https://omnisync-app.vercel.app'),
    openGraph: {
      title,
      description,
      url: `https://omnisync-app.vercel.app/${locale}`,
      siteName: 'Akeon',
      locale: isEn ? 'en_US' : 'tr_TR',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!['tr', 'en'].includes(locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <AuthProvider>
          <NextIntlClientProvider messages={messages}>
            {children}
          </NextIntlClientProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
