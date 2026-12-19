"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { useTranslation } from "@/hooks/use-translation"
import { realEstatePath } from "@/lib/site"

// Band linking to the real estate page (home and services page)
export function RealEstateBand({ className = "" }: { className?: string }) {
  const { t, lang } = useTranslation()

  return (
    <div className={`surface-card flex flex-col gap-3 p-6 md:flex-row md:items-center md:justify-between md:p-8 ${className}`}>
      <p className="font-display text-xl font-bold tracking-[-0.02em]">{t("realestate_band_question")}</p>
      <Link href={realEstatePath(lang)} className="text-link text-primary">
        {t("realestate_band_link")} <ArrowUpRight aria-hidden="true" />
      </Link>
    </div>
  )
}
