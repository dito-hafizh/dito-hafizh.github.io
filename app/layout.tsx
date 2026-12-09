import { ThemeProvider } from '@/context/theme-context';
import { ME } from '@/data';
import Footer from '@/layout/footer';
import Navbar from '@/layout/navbar';
import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://dito-hafizh.github.io'),
  title: {
    default: `${ME.name} | ${ME.profession}`,
    template: `%s | ${ME.name}`,
  },
  description: ME.description,
  keywords: [
    'Software Engineer',
    'Mobile Developer',
    'Backend Engineer',
    'Kotlin',
    'Java',
    'Flutter',
    'Golang',
    'Elixir',
    'GCP',
    'AWS',
    'Data Mining',
    'Surabaya',
    'Indonesia',
  ],
  authors: [{ name: ME.name, url: ME.github }],
  creator: ME.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://dito-hafizh.github.io',
    title: `${ME.name} | ${ME.profession}`,
    description: ME.description,
    siteName: `${ME.name} Portfolio`,
    images: [
      {
        url: '/image_metadata.webp',
        width: 1200,
        height: 630,
        alt: `${ME.name} - ${ME.profession}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${ME.name} | ${ME.profession}`,
    description: ME.description,
    images: ['/image_metadata.webp'],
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
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('moon-civi-theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <ThemeProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-[680px] px-5 pt-10 pb-24 sm:px-6 sm:pt-14 print:max-w-none print:px-0 print:py-0">
            {children}
            <Footer />
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
