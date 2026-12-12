import type { Metadata } from "next";
import AiLabelClient from "./AiLabelClient";
import { SITE_URL } from "@/config";

export const metadata: Metadata = {
  title: "Free AI content label generator — EU AI Act, Russia 243-FZ, Vietnam",
  description:
    "Generate the right label for AI-generated text, images, audio and video: visible wording plus machine-readable HTML/CSS snippet for the EU AI Act, Russia's 243-FZ (marking from 01.03.2027) and Vietnam's AI Law. Free, no sign-up.",
  alternates: { canonical: `${SITE_URL}/tools/ai-label` },
  openGraph: {
    title: "Free AI content label generator",
    description: "Visible wording + machine-readable snippet for EU, RU and VN rules.",
    url: `${SITE_URL}/tools/ai-label`,
    images: [{ url: "/og/og-default.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <AiLabelClient />;
}
