import type React from "react"
import type { Metadata } from "next"
import { Roboto } from "next/font/google"
import "./globals.css"
import { Analytics } from "@vercel/analytics/next"
import { CartProvider } from "@/components/providers/cart-provider"
import { CompareProvider } from "@/components/providers/compare-provider"
import { CartDrawer } from "@/components/shop/cart-drawer"
import { CompareDrawer } from "@/components/shop/compare-drawer"
import { ThemeProvider } from "@/components/layout/theme-provider"
import { JsonLd, storeJsonLd } from "@/components/seo/json-ld"
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, shareImage } from "@/lib/site"

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bicycles2U | Pre-Owned Road & Triathlon Bikes, Sydney",
    template: "%s | Bicycles2U",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: SITE_NAME,
    url: "/",
    title: "Bicycles2U | Pre-Owned Road & Triathlon Bikes, Sydney",
    description: SITE_DESCRIPTION,
    images: [shareImage("home", "Bicycles2U: pre-owned road and triathlon bikes in Queens Park, Sydney")],
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImage("home", "Bicycles2U: pre-owned road and triathlon bikes in Queens Park, Sydney")],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: '/icon.svg',
  },
  // Paste the Google Search Console HTML-tag token into this env var to verify the site.
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={roboto.className} suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://cdn-uicons.flaticon.com/2.6.0/uicons-regular-rounded/css/uicons-regular-rounded.css" />
      </head>
      <body>
        <JsonLd data={storeJsonLd()} />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <CartProvider>
            <CompareProvider>
              {children}
              <CartDrawer />
              <CompareDrawer />
            </CompareProvider>
          </CartProvider>
        </ThemeProvider>
      </body>
      <Analytics/>
    </html>
  )
}
