"use client"

import Image from "next/image"
import { Check } from "lucide-react"
import { useEffect, useRef } from "react"
import { HandUnderline } from "@/components/site/page-intro"
import { Faq, NextStep, OFFERS } from "@/components/site/services-page"
import { Reveal } from "@/components/site/reveal"
import { useTranslation } from "@/hooks/use-translation"

// Moves the photo slightly slower than the page while scrolling (off when reduced motion is on)
function useParallax<T extends HTMLElement>(strength = 60) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const rect = el.parentElement!.getBoundingClientRect()
      const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight
      el.style.transform = `translate3d(0, ${(progress * strength).toFixed(1)}px, 0) scale(1.12)`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [strength])

  return ref
}

export default function RealEstatePage() {
  const { t } = useTranslation()
  const photoRef = useParallax<HTMLImageElement>()

  return (
    <main>
      <section className="section-dark pt-24 md:pt-32">
        <div className="mx-auto max-w-site px-page">
          <p className="eyebrow hero-in">{t("realestate_eyebrow")}</p>
          <div className="mt-6 grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-16">
            <h1 className="hero-in text-display" style={{ "--d": "120ms" } as React.CSSProperties}>
              {t("realestate_title_pre")}
              <span className="relative inline-block whitespace-nowrap">
                {t("realestate_title_word")}
                <HandUnderline />
              </span>
              {t("realestate_title_post")}
            </h1>
            <p className="hero-in text-body-lg" style={{ "--d": "260ms" } as React.CSSProperties}>
              {t("realestate_intro")}
            </p>
          </div>
          <div
            className="hero-in relative mt-16 aspect-[4/3] translate-y-16 overflow-hidden rounded-[24px] md:aspect-[21/9] md:translate-y-24"
            style={{ "--d": "320ms" } as React.CSSProperties}
          >
            <Image
              ref={photoRef}
              src="/images/imobiliario.jpg"
              alt={t("realestate_photo_alt")}
              width={1600}
              height={800}
              priority
              className="h-full w-full scale-[1.12] object-cover will-change-transform"
            />
          </div>
        </div>
      </section>

      <section className="section-light pb-20 pt-32 md:pb-28 md:pt-44">
        <div className="mx-auto max-w-site px-page">
          {OFFERS.map((offer, index) => (
            <article
              key={offer.id}
              className="grid gap-8 border-t border-line py-14 md:grid-cols-[1fr_1.2fr] md:gap-16 md:py-20"
            >
              <Reveal className="md:sticky md:top-32 md:self-start">
                <p
                  className="text-outline font-display text-[clamp(5rem,11vw,9rem)] font-bold leading-[0.85] tracking-[-0.04em] text-primary"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="eyebrow eyebrow-dark mt-8">{t(`realestate_side_${offer.id}`)}</p>
                <h2 className="mt-4 text-statement">{t(`services_lv_${offer.id}_title`)}</h2>
                <p className="mt-5 max-w-md text-ink-soft">{t(`services_lv_${offer.id}_summary`)}</p>
              </Reveal>

              <div>
                <Reveal>
                  <p className="eyebrow eyebrow-dark">{t("services_lv_who_label")}</p>
                  <p className="mt-3 text-lg">{t(`services_lv_${offer.id}_who`)}</p>
                  <p className="eyebrow eyebrow-dark mt-10">{t("services_lv_includes_label")}</p>
                </Reveal>
                <ul className="mt-4">
                  {Array.from({ length: offer.includes }, (_, i) => (
                    <li key={i}>
                      <Reveal delay={i * 70}>
                        <div className="group flex items-start gap-4 border-b border-line py-4 transition-transform duration-300 hover:translate-x-1.5">
                          <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-lime group-hover:text-lime-foreground">
                            <Check className="size-3.5" aria-hidden="true" />
                          </span>
                          <span className="text-[1.0625rem]">{t(`services_lv_${offer.id}_inc${i + 1}`)}</span>
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Faq prefix="realestate_faq" count={6} />

      <NextStep />
    </main>
  )
}
