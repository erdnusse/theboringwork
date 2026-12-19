import type { Metadata } from "next"
import { REAL_ESTATE_SLUG } from "@/lib/site"

export const SITE_URL = "https://www.theboringwork.pt"

type Lang = "pt" | "en"
type PageKey = "home" | "services" | "realEstate" | "contact"

const BANNER = {
  url: `${SITE_URL}/banner.png`,
  width: 1200,
  height: 630,
  alt: "The Boring Work",
  type: "image/png",
}

// Title and description per page and language (Google, og and twitter use the same text)
const PAGES: Record<PageKey, Record<Lang, { title: string; description: string }>> = {
  home: {
    pt: {
      title: "The Boring Work · Consultoria de gestão e back-office para empresas",
      description:
        "Tratamos do trabalho chato, para que se concentre no seu negócio. Circuito da contabilidade, apoio administrativo de RH, gestão contratual e gestão de projetos.",
    },
    en: {
      title: "The Boring Work · Management and back-office consultancy for businesses",
      description:
        "We handle the boring work, so you can focus on your business. Accounting workflow, HR admin support, contract management and project management.",
    },
  },
  services: {
    pt: {
      title: "Serviços · Consultoria operacional e Fractional COO · The Boring Work",
      description:
        "Circuito da contabilidade, apoio administrativo de RH, gestão contratual, gestão de projetos e Fractional COO, o COO externo para empresas que cresceram depressa.",
    },
    en: {
      title: "Services · Operations consulting and Fractional COO · The Boring Work",
      description:
        "Accounting workflow, HR admin support, contract management, project management and Fractional COO, the external COO for businesses that grew fast.",
    },
  },
  realEstate: {
    pt: {
      title: "Imobiliário · The Boring Work",
      description: "Gestão comercial para promotores e back-office para agências e consultores imobiliários.",
    },
    en: {
      title: "Real estate · The Boring Work",
      description: "Commercial management for developers and back-office for real estate agencies and consultants.",
    },
  },
  contact: {
    pt: {
      title: "Contacto · The Boring Work",
      description: "Conte-nos como a sua empresa trabalha hoje.",
    },
    en: {
      title: "Contact · The Boring Work",
      description: "Tell us how your business works today.",
    },
  },
}

const PATHS: Record<PageKey, Record<Lang, string>> = {
  home: { pt: "/pt", en: "/en" },
  services: { pt: "/pt/services", en: "/en/services" },
  realEstate: { pt: `/pt/${REAL_ESTATE_SLUG.pt}`, en: `/en/${REAL_ESTATE_SLUG.en}` },
  contact: { pt: "/pt/contact", en: "/en/contact" },
}

export function toLang(lang: string): Lang {
  return lang === "en" ? "en" : "pt"
}

export function ogLocale(lang: string) {
  return toLang(lang) === "en" ? "en_GB" : "pt_PT"
}

export function homeDescription(lang: string) {
  return PAGES.home[toLang(lang)].description
}

export function pageMetadata(page: PageKey, rawLang: string): Metadata {
  const lang = toLang(rawLang)
  const { title, description } = PAGES[page][lang]
  const url = `${SITE_URL}${PATHS[page][lang]}`

  return {
    title: { absolute: title },
    description,
    robots: { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: {
        "pt-PT": `${SITE_URL}${PATHS[page].pt}`,
        en: `${SITE_URL}${PATHS[page].en}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "The Boring Work",
      images: [BANNER],
      locale: ogLocale(lang),
      alternateLocale: [ogLocale(lang === "pt" ? "en" : "pt")],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [BANNER.url],
    },
  }
}

export function pageUrl(page: PageKey, lang: Lang) {
  return `${SITE_URL}${PATHS[page][lang]}`
}
