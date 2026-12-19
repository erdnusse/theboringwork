import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import HomePageContent from "@/components/site/home-page"

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return pageMetadata("home", lang)
}

export default function HomePage() {
  return <HomePageContent />
}
