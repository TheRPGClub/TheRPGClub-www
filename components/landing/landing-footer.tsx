import Link from "next/link";
import { ABOUT_PATH } from "@/lib/about";

// The front page's foot: the club's mark and name, and About (spec api#535)
// for a Visitor deciding whether to join.
export function LandingFooter() {
  return (
    <footer className="flex items-center gap-3 border-t border-border px-4 py-5 text-[0.8rem] text-faint-foreground sm:px-10">
      {/* eslint-disable-next-line @next/next/no-img-element -- the small logo at a fixed size; the optimiser adds nothing */}
      <img src="/logo.png" alt="" width={26} height={26} className="size-6.5" />
      The RPG Club · a Discord community
      <Link
        href={ABOUT_PATH}
        className="font-label ml-auto text-dim-foreground transition-colors hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
      >
        About
      </Link>
    </footer>
  );
}
