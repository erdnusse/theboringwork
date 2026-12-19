import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import ServicesPage from "@/components/site/services-page"

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return pageMetadata("services", lang)
}

export default function Services() {
  return <ServicesPage />
}
