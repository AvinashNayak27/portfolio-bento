import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Portfolio - Avinash Nayak',
  description: 'Personal portfolio website with bento-style UI built with Next.js',
  keywords: ['portfolio', 'web developer', 'next.js', 'react'],
  authors: [{ name: 'Avinash Nayak' }],
  openGraph: {
    title: 'Portfolio - Avinash Nayak',
    description: 'Personal portfolio website with bento-style UI',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <main className="min-h-screen bg-background">
          {children}
        </main>
      </body>
    </html>
  )
}
