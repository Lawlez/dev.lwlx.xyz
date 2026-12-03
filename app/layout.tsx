import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { globals } from '../globals'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'dev.lwlx.xyz | Cybersecurity & Developer blog',
    template: '%s | dev.lwlx.xyz',
  },
  description: globals.siteDescription,
  metadataBase: new URL(globals.url),
  openGraph: {
    siteName: globals.siteName,
    type: 'website',
    images: ['/lwlzcolors-lawlez-sm.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    site: globals.twitterHandle,
    creator: globals.twitterHandle,
  },
  icons: {
    icon: '/favicon.ico',
  },
  alternates: {
    types: { 'application/rss+xml': '/rss.xml' },
  },
}

export const viewport: Viewport = {
  themeColor: '#0d0e10',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Archivo (variable width + weight) for display/body, Fira Code for UI/meta/code */}
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Fira+Code:wght@300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        {globals.googleAnalyticsId && (
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${globals.googleAnalyticsId}`}
            strategy="afterInteractive"
          />
        )}
        {globals.googleAnalyticsId && (
          <Script
            id="google-analytics"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${globals.googleAnalyticsId}');
              `,
            }}
          />
        )}
      </body>
    </html>
  )
}
