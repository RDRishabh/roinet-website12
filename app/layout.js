import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const metadata = {
  title: 'ROINET Solution — Banking for Bharat',
  description: 'India\'s trusted rural-focused fintech platform. 4 crore+ customers, 70,000+ active CSPs, $5 Billion GTV. Join our network today.',
  keywords: 'AEPS, money transfer, rural banking, fintech, CSP, banking correspondent, financial inclusion, India',
  openGraph: {
    title: 'ROINET Solution — Banking for Bharat',
    description: 'India\'s trusted rural-focused fintech platform empowering 4 crore+ customers.',
    siteName: 'ROINET Solution',
    locale: 'en_IN',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Sora:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
