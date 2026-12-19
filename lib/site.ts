export const CONTACT_EMAIL = "info@theboringwork.pt"

export const SOCIAL = {
  instagram: "https://www.instagram.com/the_boringwork/",
  linkedin: "https://www.linkedin.com/company/the-boring-work/",
  facebook: "https://www.facebook.com/profile.php?id=61577336057767",
} as const

// Real estate page: /pt/imobiliario and /en/real-estate
export const REAL_ESTATE_SLUG = { pt: "imobiliario", en: "real-estate" } as const

export function realEstatePath(lang: string) {
  return lang === "en" ? `/en/${REAL_ESTATE_SLUG.en}` : `/pt/${REAL_ESTATE_SLUG.pt}`
}
