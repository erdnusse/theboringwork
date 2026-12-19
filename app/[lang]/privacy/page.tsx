import type { Metadata } from "next"
import PrivacyComponent from "@/components/privacy";

// Title per language; the description comes from the layout, in the page's language
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return {
    title: lang === "en" ? "Privacy Policy" : "Política de Privacidade",
    robots: { index: true, follow: true },
  }
}

export default function PrivacyPage() {
 
  return (
    <PrivacyComponent />
  );
}