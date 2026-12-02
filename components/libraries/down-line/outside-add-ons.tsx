import type { OutsideGroup } from "@/lib/libraries/page";
import { LineAddOns } from "@/components/libraries/down-line/line-add-ons";

// The Add-ons whose parent game isn't in this Library close the line, under
// their parent's name (plain text: the parent isn't on this page), as on
// the Franchise page.
export function OutsideAddOns({ groups }: { groups: OutsideGroup[] }) {
  return (
    <section aria-labelledby="line-outside" data-slot="line-outside" className="mt-8 border-t border-border pt-5">
      <h2 id="line-outside" className="font-label mb-3 text-[0.74rem] text-faint-foreground">
        Add-ons of games outside this Library
      </h2>
      <ul className="grid gap-x-6 gap-y-4 @xl/line:grid-cols-2 @3xl/line:grid-cols-3">
        {groups.map((group, i) => (
          <li key={group.parent ?? `none-${i}`} className="min-w-0">
            <p className="font-label flex items-center gap-2 text-[0.84rem] text-dim-foreground">
              <span aria-hidden data-slot="line-outside-stop" className="size-[11px] shrink-0 rounded-full border-[2.5px] border-dim-foreground" />
              <span className="truncate">{group.parent ?? "A game not in GameDB"}</span>
            </p>
            <LineAddOns addOns={group.games} parent={group.parent ?? "a game not in GameDB"} />
          </li>
        ))}
      </ul>
    </section>
  );
}
