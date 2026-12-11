/**
 * Global site configuration.
 *
 * PRODUCT_LINKS points each jurisdiction's primary CTA ("Get the compliance kit")
 * on the result screen. Interim wiring: the landing page's pricing section
 * (/landing#pricing, #pricing-en, #pricing-vi) — the landing pre-selects the
 * matching language version from the anchor. Replace with absolute storefront
 * URLs (Gumroad / ЮKassa / Paddle) once the checkouts are live — see README.md.
 */
export const SITE_NAME = "AI Compliance Checker";

export const PRODUCT_LINKS = {
  eu: { url: "/landing#pricing-en", price: "$149" },
  vn: { url: "/landing#pricing-vi", price: "₫1,9M" },
  ru: { url: "/landing#pricing", price: "₽9 900" },
} as const;

/** Secondary "Talk to us" CTA — free forwarding via Cloudflare Email Routing (hello@regkits.com). */
export const CONTACT_MAILTO = "mailto:hello@regkits.com";

/** Canonical site URL used for SEO metadata (og:url, metadataBase). */
export const SITE_URL = "https://regkits.com";
