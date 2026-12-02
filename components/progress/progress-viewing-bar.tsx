import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { MemberMark } from "@/components/challenges/host-badge";

// The bar over a Progress tab showing another member's progress: "Viewing
// Rowan's progress" (plus the page's note, e.g. when they Conquered) and
// the way back to the viewer's own. Phones keep the name and "Yours".
export function ProgressViewingBar({
  name,
  avatar,
  note,
  backHref,
}: {
  name: string;
  avatar: string | null;
  note?: string | null;
  backHref: string;
}) {
  return (
    <div className="mb-3.5 flex items-center gap-2.5 rounded-[3px] bg-card px-3 py-2 text-[0.92rem] text-dim-foreground shadow-[inset_0_0_0_1px_var(--color-border-strong)]">
      <MemberMark name={name} src={avatar} size={24} />
      <p className="min-w-0 truncate">
        <span className="hidden sm:inline">Viewing </span>
        <b className="font-semibold text-foreground">
          {name}
          <span className="hidden sm:inline">&rsquo;s</span>
        </b>
        <span className="hidden sm:inline">
          {" "}progress{note && `, ${note}`}
        </span>
      </p>
      <ButtonLink render={<Link href={backHref} scroll={false} />} variant="rail-link" size="bare" className="ml-auto items-center gap-1.5">
        <ArrowLeft aria-hidden className="size-3.5" />
        <span className="hidden sm:inline">Back to yours</span>
        <span className="sm:hidden">Yours</span>
      </ButtonLink>
    </div>
  );
}
