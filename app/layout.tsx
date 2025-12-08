import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import Script from "next/script"
import "./globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata = {
  title:
    "21 Connect Digital | Web Design, SEO & AI Automation for Local Businesses in NYC, Bucks County, Hunterdon, LA & OC",
  description:
    "21 Connect Digital builds modern websites, AI automations, and SEO systems for small businesses in NYC, Westchester, Bucks County, Hunterdon County, Los Angeles & Orange County. Boost leads, conversions, and Google rankings.",
  keywords: [
    "web design NYC",
    "local SEO NYC",
    "plumbing SEO",
    "HVAC marketing",
    "AI business tools",
    "Bucks County web design",
    "Hunterdon County SEO",
    "Westchester County SEO",
    "Los Angeles web design",
    "Orange County SEO",
    "small business websites",
    "AI chatbots for business",
    "conversion rate optimization",
    "Google Business optimization",
  ],
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title:
      "21 Connect Digital | Modern Websites, SEO & AI Solutions for Local Service Businesses",
    description:
      "We help service businesses grow with modern web design, AI automation, and SEO. Serving NYC, Westchester, Bucks County, Hunterdon County, Los Angeles & Orange County.",
    url: "https://www.21connectdigital.agency",
    siteName: "21 Connect Digital",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "21 Connect Digital – Web Design & SEO Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "21 Connect Digital | Web Design, AI Solutions & SEO for Local Service Companies",
    description:
      "Specializing in service-based websites, AI automation, and SEO for Plumbing, HVAC & local businesses in NYC, PA, NJ & California.",
    images: ["/og-image.jpg"],
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "21 Connect Digital",
    image: "https://www.21connectdigital.agency/logo.png",
    url: "https://www.21connectdigital.agency",
    telephone: "+1-213-399-3200",
    address: {
      "@type": "PostalAddress",
      addressLocality: "New York",
      addressRegion: "NY",
      addressCountry: "US",
    },
    priceRange: "$$",
    description:
      "NYC-based digital agency helping small businesses and startups with web design, SEO, and AI automation.",
    areaServed: [
      "New York City, NY",
      "Bucks County, PA",
      "Hunterdon County, NJ",
      "Westchester, NY",
      "Orange County, CA",
      "Los Angeles, CA",
    ],
    sameAs: ["https://www.facebook.com/21connectdigtial", "https://www.linkedin.com/company/21-connect-digital/"],
  }

  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-TDRT0L20ML"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-TDRT0L20ML', { send_page_view: true });
            `,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-TDRT0L20ML" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-TDRT0L20ML');
          `}
        </Script>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
