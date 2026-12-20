import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import './globals.css';

export const metadata: Metadata = {
  title: 'AG Prism — Native Optical UI Suite for Google Antigravity',
  description:
    'Four dark & daylight themes, a living 512K context vial, reasoning effort slider, pixel companions, live wallpaper (Beta), and Chat Mode for Google Antigravity.',
  openGraph: {
    title: 'AG Prism — Native Optical UI Suite for Google Antigravity',
    description:
      'Open-source optical UI & motion suite for Google Antigravity.',
    images: ['/assets/screenshots/social-preview.png'],
  },
  icons: {
    icon: '/assets/logo.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="obsidian">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body>
        <div className="backdrop" aria-hidden="true" />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
