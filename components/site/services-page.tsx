"use client"

import Link from "next/link"
import { ArrowUpRight, Check, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageIntro } from "@/components/site/page-intro"
import { Reveal } from "@/components/site/reveal"
import { RealEstateBand } from "@/components/site/real-estate-band"
import { useTranslation } from "@/hooks/use-translation"

// Real estate offers (shown on the real estate page)
export const OFFERS = [
  { id: "offer1", includes: 6 },
  { id: "offer2", includes: 5 },
] as const

// Services for businesses in general (home and services page)
export const BUSINESS_SERVICES = [
  { id: "svc1", includes: 5 },
  { id: "svc2", includes: 4 },
  { id: "svc3", includes: 4 },
  { id: "svc4", includes: 5 },
  { id: "svc5", includes: 5 },
] as const

export const FAQ_COUNT = 10

type OfferItem = { readonly id: string; readonly includes: number }

// Cards with "Para quem" and "Inclui"
export function OfferCards({ items, prefix }: { items: readonly OfferItem[]; prefix: string }) {
  const { t, lang } = useTranslation()

  return (
    <section className="section-light page-section">
      <div className="mx-auto grid max-w-site gap-6 px-page md:grid-cols-2">
        {items.map((offer, index) => {
          // An odd last card spans both columns, with its list beside the title
          const wide = items.length % 2 === 1 && index === items.length - 1
          return (
          <Reveal key={offer.id} delay={index * 80} className={wide ? "md:col-span-2" : undefined}>
          <article className={`group surface-card h-full p-8 md:p-10 ${wide ? "md:grid md:grid-cols-2 md:gap-x-16" : ""}`}>
            <div>
            <div className="flex items-start justify-between gap-6">
              <p
                className="text-outline font-display text-[clamp(4rem,7vw,5.5rem)] font-bold leading-[0.85] tracking-[-0.04em] text-primary"
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </p>
              <Link
                href={`/${lang}/contact`}
                aria-label={t("cta_talk_to_us")}
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-lime text-lime-foreground transition-transform duration-300 group-hover:rotate-45"
              >
                <ArrowUpRight className="size-5" aria-hidden="true" />
              </Link>
            </div>
            <h2 className="mt-8 text-card-title">{t(`${prefix}_${offer.id}_title`)}</h2>
            <p className="eyebrow eyebrow-dark mt-8">{t("services_lv_who_label")}</p>
            <p className="mt-3 text-ink-soft">{t(`${prefix}_${offer.id}_who`)}</p>
            </div>
            <div>
            <p className={`eyebrow eyebrow-dark mt-8 ${wide ? "md:mt-0" : ""}`}>{t("services_lv_includes_label")}</p>
            <ul className="mt-3">
              {Array.from({ length: offer.includes }, (_, i) => (
                <li key={i} className="flex gap-3 border-b border-line py-3 last:border-b-0">
                  <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{t(`${prefix}_${offer.id}_inc${i + 1}`)}</span>
                </li>
              ))}
            </ul>
            </div>
          </article>
          </Reveal>
          )
        })}
      </div>
    </section>
  )
}

// Frequently asked questions (services and real estate pages), with structured data for search engines
export function Faq({ prefix, count }: { prefix: string; count: number }) {
  const { t } = useTranslation()
  const items = Array.from({ length: count }, (_, i) => ({
    question: t(`${prefix}_q${i + 1}`),
    answer: t(`${prefix}_a${i + 1}`),
  }))
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  }

  return (
    <section className="section-light page-section pt-0 md:pt-0">
      <div className="mx-auto grid max-w-site gap-10 px-page md:grid-cols-[1fr_2fr] md:gap-16">
        <div>
          <h2 className="eyebrow eyebrow-dark">{t("services_faq_eyebrow")}</h2>
        </div>
        <div className="border-t border-line">
          {items.map((item, index) => (
            <details key={index} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <span className="font-display text-xl font-bold tracking-[-0.02em] transition-colors duration-300 group-open:text-primary md:text-2xl">
                  {item.question}
                </span>
                <span
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 group-open:rotate-45 group-open:bg-lime group-open:text-lime-foreground"
                  aria-hidden="true"
                >
                  <Plus className="size-5" />
                </span>
              </summary>
              <p className="max-w-2xl pb-7 text-body-lg text-ink-soft">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </section>
  )
}

// "Próximo passo" band with the contact button
export function NextStep() {
  const { t, lang } = useTranslation()

  return (
    <section className="section-dark page-section">
      <div className="mx-auto flex max-w-site flex-col items-start justify-between gap-8 px-page md:flex-row md:items-center">
        <div>
          <p className="eyebrow">{t("services_lv_cta_eyebrow")}</p>
          <h2 className="mt-5 max-w-3xl text-statement">{t("services_lv_cta_title")}</h2>
        </div>
        <Button asChild variant="lime" size="lg" className="shrink-0">
          <Link href={`/${lang}/contact`}>
            {t("services_lv_cta_button")}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  )
}

export default function ServicesPage() {
  const { t } = useTranslation()

  return (
    <main>
      <PageIntro eyebrow={t("services_lv_eyebrow")} title={t("services_lv_title")}>
        {t("services_lv_intro")}
      </PageIntro>

      <OfferCards items={BUSINESS_SERVICES} prefix="services_biz" />

      <Faq prefix="services_faq" count={FAQ_COUNT} />

      <NextStep />

      <section className="section-light py-12 md:py-16">
        <div className="mx-auto max-w-site px-page">
          <RealEstateBand />
        </div>
      </section>
    </main>
  )
}
