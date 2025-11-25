import { Inter, Sora } from 'next/font/google'
import './globals.css'

const bodyFont = Inter({ 
  subsets: ['latin'],
  variable: '--font-body'
})

const headingFont = Sora({ 
  subsets: ['latin'],
  variable: '--font-heading'
})

export const metadata = {
  title: 'AI Toys - Smart Play for Bright Futures',
  description: 'Premium AI-powered toys and children\'s products that inspire creativity, learning, and imagination'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${headingFont.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
