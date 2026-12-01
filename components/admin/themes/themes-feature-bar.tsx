import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FeatureState } from "@/lib/features";
import { STATE_LABEL } from "@/lib/feature-flags";
import { themesFeatureLine } from "@/lib/theme-releases";
import { cn } from "@/lib/utils";

// Each state's ink, as on the Feature Flags desk: type and a stroke only.
const STATE_INK: Record<FeatureState, string> = {
  live: "text-ok",
  preview: "text-highlight",
  off: "text-gotm",
};

// The Themes Feature's state under the desk header: a release reaches no
// Member until Themes is Live. Its state in that state's ink, one sentence,
// and the way to Feature Flags.
export function ThemesFeatureBar({ state }: { state: FeatureState | null }) {
  return (
    <div
      data-slot="themes-feature-bar"
      className="mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-2 rounded-md border border-border bg-card px-3.5 py-2.5 text-[0.92rem] text-dim-foreground"
    >
      {state && (
        <span
          data-slot="themes-feature-state"
          className={cn("font-label rounded-xs px-2 py-0.5 text-[0.78rem] font-extrabold tracking-[0.08em] shadow-[inset_0_0_0_2px_currentColor]", STATE_INK[state])}
        >
          {STATE_LABEL[state]}
        </span>
      )}
      <span className="min-w-0 flex-1 basis-60">{themesFeatureLine(state)}</span>
      <Link
        href="/admin/features"
        className="font-label inline-flex items-center gap-1.5 text-[0.82rem] font-extrabold tracking-[0.06em] text-foreground transition-colors hover:text-highlight [&_svg]:size-4 [&_svg]:text-gotm"
      >
        Feature Flags
        <ArrowRight aria-hidden />
      </Link>
    </div>
  );
}
