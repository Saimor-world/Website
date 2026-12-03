// app/layout.tsx
import type { Metadata } from 'next';
import '@fontsource/cormorant-garamond/latin-300.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-ext-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-700.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import './globals.css';
import './brand.css';
import '../design-system/saimor-tokens.css';
import ClientProviders from '../components/ClientProviders';
import AuthProvider from '../components/AuthProvider';
import LayoutWrapper from '../components/LayoutWrapper';
import CookieBanner from '@/components/CookieBanner';
import PWARegistration from '@/components/PWARegistration';
import ErrorBoundary from '@/components/ErrorBoundary';
import SkipLink from '@/components/SkipLink';
import { LITE_MODE_SCRIPT } from '@/lib/lite-mode-script';

const SYSTEM_TITLE = 'SAIMÔR – Make work fun again.';
const SYSTEM_DESCRIPTION = 'Arbeit braucht Raum. SAIMÔR OS bringt Mail, Termine und Aufgaben an einen ruhigen Ort. MÔRA hält den Faden, du entscheidest.';

export const metadata: Metadata = {
  metadataBase: new URL('https://saimor.world'),
  title: {
    default: SYSTEM_TITLE,
    template: '%s – Saimôr',
  },
  description: SYSTEM_DESCRIPTION,
  icons: {
    icon: [{ url: '/brand/saimor-sigil-512.png', type: 'image/png' }],
    shortcut: '/brand/saimor-sigil-512.png',
    apple: '/brand/saimor-sigil-512.png',
  },
  keywords: [
    'Saimôr',
    'Saimôr OS',
    'YORI',
    'MÔRA',
    'KI Arbeitsraum',
    'AI Workspace',
    'proaktive KI Assistenz',
    'souveräne KI',
    'Dateien und KI',
    'Arbeitsorganisation mit KI',
    'Security Check',
    'KI Schulung',
    'KI Workshop',
  ],
  authors: [{ name: 'Saimôr' }],
  creator: 'Saimôr',
  publisher: 'Saimôr',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: SYSTEM_TITLE,
    description: SYSTEM_DESCRIPTION,
    url: '/de',
    siteName: 'Saimôr',
    images: [
      {
        url: '/og',
        width: 1200,
        height: 630,
        alt: 'SAIMÔR – Make work fun again.',
      },
    ],
    locale: 'de_DE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SYSTEM_TITLE,
    description: SYSTEM_DESCRIPTION,
    images: ['/og'],
    creator: '@saimorworld',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/de',
    languages: {
      de: '/de',
      en: '/en',
      'x-default': '/de',
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" data-saimor="pb-1.2" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <script dangerouslySetInnerHTML={{ __html: LITE_MODE_SCRIPT }} />
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#050706" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Saimôr',
              url: 'https://saimor.world',
              logo: 'https://saimor.world/brand/saimor-sigil-restored-v1.webp',
              description: 'Produktstudio hinter Saimôr OS, YORI und MÔRA sowie Beratung, Workshops und Umsetzung rund um praktische KI-Arbeit.',
              foundingDate: '2024',
              contactPoint: {
                '@type': 'ContactPoint',
                email: 'contact@saimor.world',
                contactType: 'customer service',
                availableLanguage: ['German', 'English'],
              },
            }),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'Saimôr OS',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              url: 'https://saimor.world/de',
              description: 'Arbeitsraum für Dateien, Termine, Aufgaben, Integrationen und KI. MÔRA hält den Arbeitskontext und kann auf vorhandenem Kontext aufbauen.',
              featureList: [
                'Gemeinsamer Arbeitskontext',
                'MÔRA Assistenz',
                'Dateien, Kalender und Aufgaben',
                'Security Check als Einstieg',
              ],
              author: {
                '@type': 'Organization',
                name: 'Saimôr',
              },
            }),
          }}
        />
      </head>
      <body className="bg-[#050706] text-white antialiased" suppressHydrationWarning>
        <ErrorBoundary>
          <SkipLink />
          <AuthProvider>
            <ClientProviders />
            <PWARegistration />
            {process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1' ? null : <CookieBanner />}
            <LayoutWrapper>
              <main id="main-content" role="main">
                {children}
              </main>
            </LayoutWrapper>
          </AuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
