import Link from "next/link";
import { cn } from "@/lib/utils";

export type FranchiseViewKey = "games" | "progress" | "history";

// The Games / Progress / History switch (design pick 6C; Progress from pick
// 1E): Anton words on the 2px paper rule, the current one paper over a 4px
// paper bar, each with its count (Progress counts the viewer's Mainline,
// "11/16"). The view is kept in the address (`?view=history`). An action
// (Link a game, in edit mode) sits at the rule's right, and wraps under the
// words when there's no room; the words themselves stay on one row (tighter
// on phones, and again under 390px, so all three fit with long counts).
// The Platform and Company pages (www#279) use it too, with their own
// addresses (`href`).
export function FranchiseSwitch({
  franchiseId,
  current,
  views,
  action,
  href = (key) => (key === "games" ? `/franchises/${franchiseId}` : `/franchises/${franchiseId}?view=${key}`),
}: {
  franchiseId: number;
  current: FranchiseViewKey;
  views: { key: FranchiseViewKey; label: string; count: number | string }[];
  action?: React.ReactNode;
  href?: (key: FranchiseViewKey) => string;
}) {
  return (
    <div data-slot="franchise-switch" className="mt-8 mb-5 flex flex-wrap items-baseline gap-x-6 gap-y-3 border-b-2 border-foreground pb-2">
      <nav aria-label="Views" className="flex min-w-0 items-baseline gap-x-3 min-[390px]:gap-x-4 sm:gap-x-6">
        {views.map((view) => {
          const on = view.key === current;
          return (
            <Link
              key={view.key}
              href={href(view.key)}
              scroll={false}
              aria-current={on ? "page" : undefined}
              className={cn(
                "font-headline relative inline-flex shrink-0 items-baseline gap-1.5 whitespace-nowrap text-[1.3rem] min-[390px]:text-[1.45rem] sm:gap-2 leading-[0.9] sm:text-[1.875rem] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight",
                on
                  ? "text-foreground after:absolute after:inset-x-0 after:-bottom-3 after:h-1 after:bg-foreground after:content-['']"
                  : "text-faint-foreground hover:text-foreground",
              )}
            >
              {view.label}
              <span className="font-label text-[0.8rem] tracking-[0.08em] text-faint-foreground">{view.count}</span>
            </Link>
          );
        })}
      </nav>
      {action && <div className="ml-auto self-center">{action}</div>}
    </div>
  );
}
