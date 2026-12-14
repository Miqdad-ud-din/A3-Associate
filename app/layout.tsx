import type { Metadata } from 'next'
import { Montserrat, Open_Sans } from 'next/font/google'
import './globals.css'

// Headings + body via next/font/google (self-optimized, no layout shift).
// Weights match the stitch-*.html Google Fonts requests.
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
})

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-open-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'A3 Associates | Energy Supply & Petroleum Trading',
  description:
    'A3 Associates — your trusted partner in energy supply and petroleum trading across Pakistan.',
  icons: {
    // 32x32 favicon generated from a3-mark-square-transparent.png (see the
    // favicon-32x32.png entry in public/images/logo/README.md). The larger
    // square mark is reused for the Apple touch icon.
    icon: '/favicon-32x32.png',
    apple: '/images/logo/a3-mark-square-transparent.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${montserrat.variable} ${openSans.variable}`}>
      <head>
        {/* Material Symbols Outlined (icon ligature font) — loaded via <link>
            the same way the stitch-*.html mockups do; next/font/google does
            not support icon fonts well. */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-surface text-on-surface antialiased">
        {children}
      </body>
    </html>
  )
}
