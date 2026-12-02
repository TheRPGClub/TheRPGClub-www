import type { LibraryKind } from "@/lib/libraries/types";
import { cn } from "@/lib/utils";

// The Down line's key: the completed ring with the viewer's count here, the
// beaten-elsewhere chip (a Platform only, shown with one from the line), the Add-on stop and the dashed
// Upcoming stop, each only when the line shows one. In "The line" panel it
// stacks under a rule; elsewhere it is a row above the line.
export function LineKey({
  kind,
  here,
  done,
  elsewhere,
  addOns,
  upcoming,
  stacked = false,
  className,
}: {
  kind: LibraryKind;
  // "PS4", or the Library's name.
  here: string;
  done: number | null;
  // A real beaten-elsewhere chip from the line ("PS5"), or null when none.
  elsewhere: string | null;
  addOns: boolean;
  upcoming: boolean;
  stacked?: boolean;
  className?: string;
}) {
  if (done === null && !addOns && !upcoming) return null;
  return (
    <ul
      aria-label="Key"
      data-slot="library-key"
      className={cn(
        "font-label flex text-[0.72rem] leading-none text-dim-foreground",
        stacked ? "mt-3.5 flex-col gap-2.5 border-t border-border pt-3" : "flex-wrap gap-x-4 gap-y-2",
        className,
      )}
    >
      {done !== null && (
        <li className="flex items-center gap-2">
          <i aria-hidden data-slot="library-key-done" className="mx-[3px] h-4 w-3 rounded-[2px] bg-muted outline-2 outline-offset-1 outline-highlight" />
          {kind === "platform" ? `Completed on ${here}` : "Completed"}
          <b className="font-headline text-[0.95rem] font-normal text-foreground">{done}</b>
        </li>
      )}
      {elsewhere && (
        <li className="flex items-center gap-2">
          <i aria-hidden data-slot="library-key-elsewhere" className="rounded-[2px] px-[3px] py-0.5 text-[0.58rem] text-dim-foreground not-italic ring-1 ring-dim-foreground/35 ring-inset">
            {elsewhere}
          </i>
          Beaten elsewhere
        </li>
      )}
      {addOns && (
        <li className="flex items-center gap-2">
          <i aria-hidden data-slot="library-key-add-on" className="mx-[3px] size-2.5 bg-highlight" />
          Add-on
        </li>
      )}
      {upcoming && (
        <li className="flex items-center gap-2">
          <i aria-hidden data-slot="library-key-upcoming" className="mx-[1px] size-3.5 rounded-full border-[2.5px] border-dashed border-dim-foreground" />
          Upcoming{stacked && " · out of totals"}
        </li>
      )}
    </ul>
  );
}
