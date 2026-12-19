import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { redirect } from "next/navigation"
import RealEstatePage from "@/components/site/real-estate-page"
import { realEstatePath } from "@/lib/site"

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return pageMetadata("realEstate", lang)
}

// Portuguese URL of the real estate page; /en/imobiliario goes to /en/real-estate
export default async function ImobiliarioPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (lang !== "pt") redirect(realEstatePath(lang))
  return <RealEstatePage />
}
