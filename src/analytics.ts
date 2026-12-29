/**
 * Privacy-first analytics helper.
 *
 * Events carry names and minimal props only (jurisdiction, language, verdict
 * level) — quiz answers never leave the browser, so the privacy promise on the
 * start screen stays true. Each goal is forwarded to every analytics provider
 * that is configured in src/config.ts and actually loaded; when none is
 * configured, track() is a no-op.
 */
import { ANALYTICS } from "@/config";

export type TrackEvent =
  | "start_check"
  | "quiz_complete"
  | "checkout_click"
  | "tripwire_click"
  | "email_capture"
  | "telegram_click"
  | "tool_used"
  | "project_link_click";

type WindowWithAnalytics = Window & {
  plausible?: (name: string, options?: { props?: Record<string, string> }) => void;
  gtag?: (...args: unknown[]) => void;
  ym?: (counterId: number, action: string, goal: string, params?: Record<string, string>) => void;
};

export function track(
  name: TrackEvent,
  props: Record<string, string> = {},
): void {
  if (typeof window === "undefined") return;
  const w = window as WindowWithAnalytics;
  try {
    if (ANALYTICS.plausibleDomain !== "PENDING" && typeof w.plausible === "function") {
      w.plausible(name, { props });
    }
    if (typeof w.gtag === "function") {
      w.gtag("event", name, props);
    }
    if (
      ANALYTICS.yandexMetrica !== "PENDING" &&
      typeof w.ym === "function"
    ) {
      w.ym(Number(ANALYTICS.yandexMetrica), "reachGoal", name, props);
    }
  } catch {
    // Analytics must never break the funnel.
  }
}
