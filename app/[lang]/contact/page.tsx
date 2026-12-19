import type { Metadata } from "next"
import { pageMetadata } from "@/lib/metadata"
import ContactSection from "@/components/contact-page-component";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  return pageMetadata("contact", lang)
}

export default function ContactPage() {
  return <ContactSection />;
}