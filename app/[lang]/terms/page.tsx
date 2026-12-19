import type { Metadata } from "next"
import TermsComponent from "@/components/terms";

// Title per language; the description comes from the layout, in the page's language
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return {
    title: lang === "en" ? "Terms and Conditions" : "Termos e Condições",
    robots: { index: true, follow: true },
  }
}

export default function TermsPage() {
  return (
   <TermsComponent />
  );
}