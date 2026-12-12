import type { Metadata } from "next";
import { PayShell, PayEnSection, PayCrossLinks } from "@/components/pay/Sections";

export const metadata: Metadata = {
  title: "Payment & delivery — RegKit (EU AI Act Kit Core, $149)",
  description:
    "Pay for RegKit kits: international customers order the EU AI Act Kit Core ($149) by email invoice while the card checkout (Paddle) is being connected. Files are delivered by e-mail within one business day.",
  alternates: {
    canonical: "/pay/en/",
    languages: { en: "/pay/en/", ru: "/pay/ru/", vi: "/pay/vn/", "x-default": "/pay/" },
  },
};

export default function PayEnPage() {
  return (
    <PayShell
      badge="Payment — International"
      title="Payment and delivery — RegKit"
      contactLabel="Payment questions:"
      homeHref="/"
      intro={
        <>
          You pay the sole proprietor directly — no middlemen, no subscriptions, no
          auto-charges. Files arrive by e-mail within one business day. Promo code{" "}
          <span className="font-bold text-navy-900">FIRST10</span> — 20% off for the first 10
          buyers: just mention it in your email.
        </>
      }
    >
      <PayEnSection />
      <PayCrossLinks current="en" />
    </PayShell>
  );
}
