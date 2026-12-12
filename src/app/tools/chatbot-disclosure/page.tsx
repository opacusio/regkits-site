import type { Metadata } from "next";
import ChatbotDisclosureClient from "./ChatbotDisclosureClient";
import { SITE_URL } from "@/config";

export const metadata: Metadata = {
  title: "Free EU AI Act Article 50 chatbot disclosure generator",
  description:
    "Generate a compliant AI chatbot disclosure for your website in one minute: Article 50(1) EU AI Act notice text, ready-to-paste HTML and a human-handoff line. Free, no sign-up.",
  alternates: { canonical: `${SITE_URL}/tools/chatbot-disclosure` },
  openGraph: {
    title: "Free AI chatbot disclosure generator (EU AI Act Art. 50)",
    description: "Paste two fields, get a compliant Article 50 notice for your site.",
    url: `${SITE_URL}/tools/chatbot-disclosure`,
    images: [{ url: "/og/og-eu.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <ChatbotDisclosureClient />;
}
