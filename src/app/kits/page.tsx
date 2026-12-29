import type { Metadata } from "next";

/**
 * /kits/ used to hold the AI Compliance Checker home while the root of
 * regkits.com was a project hub (2026-12-29). The checker is back at the
 * root, so this route only redirects visitors (and preserves old links).
 */

export const metadata: Metadata = {
  title: "Redirecting…",
  robots: { index: false, follow: true },
};

export default function KitsRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/" />
      <script dangerouslySetInnerHTML={{ __html: 'location.replace("/");' }} />
      <p>
        The AI Compliance Checker lives at <a href="/">regkits.com</a> —
        redirecting…
      </p>
    </>
  );
}
