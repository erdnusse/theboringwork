import { redirect } from "next/navigation"
import RealEstatePage from "@/components/site/real-estate-page"
import { realEstatePath } from "@/lib/site"

// Portuguese URL of the real estate page; /en/imobiliario goes to /en/real-estate
export default async function ImobiliarioPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (lang !== "pt") redirect(realEstatePath(lang))
  return <RealEstatePage />
}
