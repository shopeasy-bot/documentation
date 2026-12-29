import { Analytics } from '@vercel/analytics/next';
import './global.css';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { archivo, ggsans } from '@/components/site/fonts';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { absoluteUrl, siteUrl } from '@/lib/site';
import { JsonLd } from '@/components/json-ld';
import { ogImage, SHORT_PITCH, TAGLINE } from '@/lib/seo';
import { UserProvider } from '@/context/user';
import { CrispChat, HelpBubble } from '@/components/crisp';


export const metadata: Metadata = {
  title: { default: 'ShopEasy | ' + TAGLINE, template: '%s | ShopEasy' },
  description: SHORT_PITCH,
  applicationName: 'ShopEasy',
  keywords: ['bot de vendas discord', 'bot de vendas grátis', 'bot discord sem taxa', 'loja no discord', 'vender no discord', 'pix discord', 'shopeasy', 'shop easy', 'ecommerce discord'],
  authors: [{ name: 'Zyven Studio', url: absoluteUrl('/support') }],
  publisher: 'ShopEasy',
  category: 'technology',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  metadataBase: new URL(siteUrl),
  icons: { icon: [{ url: '/shopeasy.svg' }] },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'ShopEasy',
    locale: 'pt_BR',
    title: 'ShopEasy | ' + TAGLINE,
    description: SHORT_PITCH,
    images: [ogImage(TAGLINE)],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ShopEasy | ' + TAGLINE,
    description: SHORT_PITCH,
    images: [ogImage(TAGLINE).url],
  },
  alternates: {
    canonical: './',
    languages: { 'pt-BR': './' },
    types: { 'text/plain': absoluteUrl('/llms.txt') },
  },
};

const organizationJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ShopEasy',
    url: siteUrl,
    logo: absoluteUrl('/shopeasy.svg'),
    foundingDate: '2023',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ShopEasy',
    url: siteUrl,
    inLanguage: 'pt-BR',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'ShopEasy',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Discord',
    url: siteUrl,
    description: SHORT_PITCH,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL', description: 'Plano Básico grátis, sem porcentagem sobre as vendas' },
  },
];

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-br" className={`${archivo.variable} ${ggsans.variable}`} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <JsonLd data={organizationJsonLd} />
        <RootProvider    
           i18n={{
            locale: 'pt',
            translations: {
              toc: 'Índice',
              search: 'Pesquisar',
              lastUpdate: 'Última atualização',
              searchNoResult: 'Nenhum resultado',
              previousPage: 'Anterior',
              nextPage: 'Próximo',
              chooseLanguage: 'Escolher idioma'
            }
          }}
            theme={{
               defaultTheme: "light",
               forcedTheme: "light",
            }}>
              
            <UserProvider>
            {children}
            <CrispChat />
            <HelpBubble />
          </UserProvider>
               <Analytics />
            </RootProvider>
      </body>
    </html>
  );
}
