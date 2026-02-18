import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/ThemeProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Avinash Nayak - Full-stack Developer & Web3 Enthusiast',
  description: 'Portfolio of Avinash Nayak - Full-stack developer with expertise in Web3, blockchain, and modern web technologies.',
  keywords: ['Avinash Nayak', 'Full-stack Developer', 'Web3', 'Blockchain', 'React', 'Next.js', 'Portfolio'],
  authors: [{ name: 'Avinash Nayak' }],
  creator: 'Avinash Nayak',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://bento.me/avinashnayak',
    title: 'Avinash Nayak - Full-stack Developer & Web3 Enthusiast',
    description: 'Portfolio of Avinash Nayak - Full-stack developer with expertise in Web3, blockchain, and modern web technologies.',
    siteName: 'Avinash Nayak Portfolio',
    images: [
      {
        url: 'https://avatars.githubusercontent.com/u/92907147?v=4',
        width: 1200,
        height: 630,
        alt: 'Avinash Nayak',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Avinash Nayak - Full-stack Developer & Web3 Enthusiast',
    description: 'Portfolio of Avinash Nayak - Full-stack developer with expertise in Web3, blockchain, and modern web technologies.',
    creator: '@Avinashnayak27',
    images: ['https://avatars.githubusercontent.com/u/92907147?v=4'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}