import type { Dictionary } from "@/types";

export default function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white px-4 py-6">
      <p className="mx-auto max-w-6xl text-center text-xs text-slate-500 sm:text-sm">
        {t.ui.footer}
      </p>
    </footer>
  );
}
