import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'The Story of asd - Portfolio',
  description: 'A digital portfolio showcasing the journey of asd - Problem solver, lifelong learner, and passionate developer from Bangladesh',
  keywords: ['portfolio', 'developer', 'full-stack', 'AI', 'climate tech', 'Bangladesh'],
  authors: [{ name: 'asd' }],
  openGraph: {
    title: 'The Story of asd - Portfolio',
    description: 'A digital portfolio showcasing the journey of asd',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.className} bg-paper min-h-screen`}>
        {children}
      </body>
    </html>
  )
}
