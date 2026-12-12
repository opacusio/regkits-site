import type { Metadata } from "next";
import CheckerApp from "@/components/CheckerApp";

/**
 * English locale (default). The hreflang cluster below covers the three
 * checker locales; every page in the cluster repeats the same set.
 */
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { en: "/", ru: "/ru", vi: "/vi", "x-default": "/" },
  },
};

export default function Home() {
  return <CheckerApp initialLang="en" />;
}
