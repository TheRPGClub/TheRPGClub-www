import type { ReactNode } from "react";
import { membersText, releaseDate, releasedAtLaunch, releaserName, type ThemeReleaseEntry } from "@/lib/theme-releases";

// One "·" segment of the release line, kept whole so the line breaks only
// at its separators.
function Seg({ children }: { children: ReactNode }) {
  return <span className="whitespace-nowrap">{children}</span>;
}

// "Released 30 Nov 2026 by Ana · chosen by 12 Members"; a Theme the seed
// released reads "Released at launch, 30 Nov 2026". The default says what
// it is instead.
export function ReleaseLine({ entry }: { entry: ThemeReleaseEntry }) {
  const chosen = <Seg>chosen by <strong>{membersText(entry.chosen_count)}</strong></Seg>;
  if (entry.default) return <><Seg>The club default</Seg> · {chosen} · <Seg>Visitors always see it</Seg></>;
  if (!entry.released) return <><Seg>Not released</Seg> · {chosen}</>;
  const date = releaseDate(entry.released_at);
  if (releasedAtLaunch(entry)) {
    return (
      <>
        <Seg>Released at launch{date && <>, <strong>{date}</strong></>}</Seg> · {chosen}
      </>
    );
  }
  const by = releaserName(entry);
  return (
    <>
      <Seg>
        Released{date && <> <strong>{date}</strong></>}
        {by && <> by <strong>{by}</strong></>}
      </Seg>{" "}
      · {chosen}
    </>
  );
}
