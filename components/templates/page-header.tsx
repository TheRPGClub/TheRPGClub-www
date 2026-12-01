import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BackLink } from "@/components/shell/back-link";

// Page and section headings in the masthead voice: an Anton title sitting on
// a paper rule, with an optional count and trailing actions on the same
// baseline. `PageHeader` opens a page; `SectionHeading` opens a department
// inside one.

export function PageHeader({
  title,
  badge,
  count,
  description,
  wideDescription = false,
  actions,
  back,
  className,
}: {
  title: ReactNode;
  // A nested page's way back to its parent, above the title (BackLink).
  back?: { href: string; label: string };
  // A chip set beside the title, e.g. the staff "Preview" badge.
  badge?: ReactNode;
  // A tally beside the title, e.g. "312 games".
  count?: ReactNode;
  description?: ReactNode;
  // The intro runs the page's full width instead of a 65ch measure (About,
  // whose intro sits over full-width bands).
  wideDescription?: boolean;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <header data-slot="page-header" className={cn("space-y-3", className)}>
      {back && <BackLink {...back} className="mb-0" />}
      <div data-slot="page-header-rule" className="flex flex-wrap items-end gap-x-5 gap-y-3 border-b-2 border-foreground pb-3">
        <h1 data-slot="page-header-title" className="font-headline text-5xl text-balance sm:text-6xl">
          {title}
        </h1>
        {badge && <div className="pb-2">{badge}</div>}
        {count != null && (
          <p data-slot="page-header-count" className="font-label pb-1 text-sm text-faint-foreground">{count}</p>
        )}
        {actions && (
          <div className="ml-auto flex flex-wrap items-center gap-2 pb-1">
            {actions}
          </div>
        )}
      </div>
      {description && (
        <p data-slot="page-header-description" className={cn("text-dim-foreground", !wideDescription && "max-w-[65ch]")}>{description}</p>
      )}
    </header>
  );
}

export function SectionHeading({
  title,
  count,
  action,
  as: Heading = "h2",
  className,
}: {
  title: ReactNode;
  count?: ReactNode;
  action?: ReactNode;
  as?: "h2" | "h3";
  className?: string;
}) {
  return (
    <div
      data-slot="section-heading"
      className={cn(
        "flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-2 border-foreground pb-2.5",
        className,
      )}
    >
      <Heading data-slot="section-heading-title" className="font-headline text-3xl">{title}</Heading>
      {count != null && (
        <span data-slot="section-heading-count" className="font-label text-sm text-faint-foreground">{count}</span>
      )}
      {action && <div className="ml-auto">{action}</div>}
    </div>
  );
}

// The "All 112 rounds →" style trailing link used beside headings.
export const headingLinkClass =
  "font-label group inline-flex items-center gap-1.5 text-sm font-extrabold text-foreground transition-colors hover:text-highlight [&_svg]:size-4 [&_svg]:text-gotm motion-safe:[&_svg]:transition-transform motion-safe:hover:[&_svg]:translate-x-0.5";
