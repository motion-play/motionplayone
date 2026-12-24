import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Sidebar } from "@/components/Sidebar2"
import { ClientProviders } from '@/app/ClientProviders';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://motionplay.vercel.app'),

  title: {
    default: 'MotionPlay — Your body is the controller',
    template: '%s | MotionPlay',
  },

  description:
    'Turn your webcam into a motion controller. Play browser games with real-time pose detection, no hardware or downloads — plus Solana competitions with SOL prize pools.',

  keywords: [
    'motion games',
    'pose detection',
    'webcam games',
    'Solana competitions',
    'web3 gaming',
    'MotionPlay',
  ],

  authors: [{ name: 'MotionPlay' }],
  creator: 'MotionPlay',
  publisher: 'MotionPlay',

  openGraph: {
    title: 'MotionPlay — Your body is the controller',
    description:
      'Webcam games powered by real-time pose detection. No controllers. No downloads. Just you.',
    url: 'https://motionplay.vercel.app',
    siteName: 'MotionPlay',
    images: [
      {
        url: 'https://motionplay.vercel.app/image3.png',
        width: 1200,
        height: 630,
        alt: 'MotionPlay',
      },
    ],
    locale: 'en_UK',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'MotionPlay — Your body is the controller',
    description:
      'Webcam games powered by real-time pose detection. No controllers. No downloads. Just you.',
    creator: '@motionplay',
    images: ['https://motionplay.vercel.app/twitter-image.png'],
  },

  icons: {
    icon: 'https://motionplay.vercel.app/favicon.ico',
    shortcut: 'https://motionplay.vercel.app/favicon-16x16.png',
    apple: 'https://motionplay.vercel.app/apple-touch-icon.png',
  },

  alternates: {
    canonical: 'https://motionplay.vercel.app',
  },
};

export const viewport: Viewport = {
  themeColor: '#0b0c0a',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} bg-background`}>
      <head>
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="font-sans antialiased">
        <Sidebar />
        <ClientProviders>{children}</ClientProviders>
        <Analytics />
      </body>
    </html>
  )
}
