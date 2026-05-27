import './globals.css'

export const metadata = {
  title: 'TikTok Ads Mastery Course | Learn Profitable TikTok Advertising',
  description: 'Master TikTok Ads from scratch. Learn how to run profitable campaigns, get clients, grow businesses, and earn money with TikTok advertising. Enroll for ₦25,000.',
  keywords: 'TikTok ads course, TikTok advertising Nigeria, learn TikTok ads, TikTok marketing course, digital marketing Nigeria',
  openGraph: {
    title: 'TikTok Ads Mastery Course',
    description: 'Learn how to run profitable TikTok Ads for businesses. Get clients, grow brands, and earn money with TikTok advertising.',
    type: 'website',
    locale: 'en_NG',
    siteName: 'TikTok Ads Mastery',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TikTok Ads Mastery Course',
    description: 'Learn how to run profitable TikTok Ads for businesses.',
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#010101',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <script src="https://js.paystack.co/v1/inline.js" async></script>
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
