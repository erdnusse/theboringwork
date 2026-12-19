"use client"

import Link from "next/link"
import { ArrowUpRight, Check } from "lucide-react"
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
] as const

type OfferItem = { readonly id: string; readonly includes: number }

// Cards with "Para quem" and "Inclui"
export function OfferCards({ items, prefix }: { items: readonly OfferItem[]; prefix: string }) {
  const { t, lang } = useTranslation()

  return (
    <section className="section-light page-section">
      <div className="mx-auto grid max-w-site gap-6 px-page md:grid-cols-2">
        {items.map((offer, index) => (
          <Reveal key={offer.id} delay={index * 80}>
          <article className="group surface-card h-full p-8 md:p-10">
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
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 hover:bg-lime hover:text-lime-foreground group-hover:bg-lime group-hover:text-lime-foreground"
              >
                <ArrowUpRight className="size-5" aria-hidden="true" />
              </Link>
            </div>
            <h2 className="mt-8 text-card-title">{t(`${prefix}_${offer.id}_title`)}</h2>
            <p className="eyebrow eyebrow-dark mt-8">{t("services_lv_who_label")}</p>
            <p className="mt-3 text-ink-soft">{t(`${prefix}_${offer.id}_who`)}</p>
            <p className="eyebrow eyebrow-dark mt-8">{t("services_lv_includes_label")}</p>
            <ul className="mt-3">
              {Array.from({ length: offer.includes }, (_, i) => (
                <li key={i} className="flex gap-3 border-b border-line py-3 last:border-b-0">
                  <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{t(`${prefix}_${offer.id}_inc${i + 1}`)}</span>
                </li>
              ))}
            </ul>
          </article>
          </Reveal>
        ))}
      </div>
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

      <NextStep />

      <section className="section-light py-12 md:py-16">
        <div className="mx-auto max-w-site px-page">
          <RealEstateBand />
        </div>
      </section>
    </main>
  )
}
