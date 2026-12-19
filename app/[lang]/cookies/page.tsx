import type { Metadata } from "next"
import CookiesComponent from "@/components/cookies";

// Title per language; the description comes from the layout, in the page's language
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return {
    title: lang === "en" ? "Cookies" : "Cookies",
    robots: { index: true, follow: true },
  }
}

export default function CookiesPage() {
  
  return (
   <CookiesComponent />
  );
}