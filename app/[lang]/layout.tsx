import type React from "react"
import "./globals.css"
import { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, DM_Sans } from "next/font/google"
import { Toaster } from "sonner"
import SiteHeader from "@/components/site/site-header"
import SiteFooter from "@/components/site/site-footer"
import { LanguageProvider } from '@/context/LanguageProvider'
import CookieConsent from "@/components/site/cookie-consent"
import { SITE_URL, homeDescription, ogLocale } from "@/lib/metadata"

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" })

export const viewport: Viewport = {
  themeColor: "#5e3cf0",
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const description = homeDescription(lang)
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: "The Boring Work",
      template: "%s · The Boring Work",
    },
    description,
    keywords: ["The Boring Work", "Consultoria", "Back-office", "Fractional COO"],
    openGraph: {
      title: "The Boring Work",
      description,
      siteName: "The Boring Work",
      images: [
        {
          url: `${SITE_URL}/banner.png`,
          width: 1200,
          height: 630,
          alt: "The Boring Work",
          type: "image/png",
        },
      ],
      locale: ogLocale(lang),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "The Boring Work",
      description,
      images: [`${SITE_URL}/banner.png`],
    },
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
      apple: "/favicon.ico",
    },
  }
}

export default async function RootLayout({ children, params }: { children: React.ReactNode, params: Promise<{ lang: string }> }) {
  const awaitedParams = await params;
  return (
    <html lang={awaitedParams.lang === 'en' ? 'en' : 'pt-PT'} className={`${dmSans.variable} ${bricolage.variable}`}>
      <body>
        <LanguageProvider initialLang={awaitedParams.lang as 'pt' | 'en'}>
          <SiteHeader />
          {children}
          <SiteFooter />
          <CookieConsent />
        </LanguageProvider>
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
