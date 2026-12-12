import type { Metadata } from "next";
import DeadlineCalculatorClient from "./DeadlineCalculatorClient";
import { SITE_URL } from "@/config";

export const metadata: Metadata = {
  title: "AI compliance deadline calculator — EU AI Act, Vietnam, Russia 243-FZ",
  description:
    "Pick your jurisdiction and launch date: see exactly which AI-law deadlines apply (EU AI Act / AI Omnibus, Vietnam AI Law 134/2025 + PDPL, Russia 243-FZ) and how long you have. Free, no sign-up.",
  alternates: { canonical: `${SITE_URL}/tools/deadline-calculator` },
  openGraph: {
    title: "AI compliance deadline calculator",
    description: "EU AI Act · Vietnam AI Law · Russia 243-FZ — your dates, mapped.",
    url: `${SITE_URL}/tools/deadline-calculator`,
    images: [{ url: "/og/og-default.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <DeadlineCalculatorClient />;
}
