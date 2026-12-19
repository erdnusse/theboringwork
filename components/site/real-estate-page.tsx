"use client"

import { PageIntro } from "@/components/site/page-intro"
import { NextStep, OfferCards, OFFERS } from "@/components/site/services-page"
import { useTranslation } from "@/hooks/use-translation"

export default function RealEstatePage() {
  const { t } = useTranslation()

  return (
    <main>
      <PageIntro eyebrow={t("realestate_eyebrow")} title={t("realestate_title")}>
        {t("realestate_intro")}
      </PageIntro>

      <OfferCards items={OFFERS} prefix="services_lv" showSummary />

      <NextStep />
    </main>
  )
}
