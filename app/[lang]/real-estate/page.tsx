import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import { redirect } from "next/navigation"
import RealEstatePage from "@/components/site/real-estate-page"
import { realEstatePath } from "@/lib/site"

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return pageMetadata("realEstate", lang)
}

// English URL of the real estate page; /pt/real-estate goes to /pt/imobiliario
export default async function RealEstateRoute({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (lang !== "en") redirect(realEstatePath(lang))
  return <RealEstatePage />
}
