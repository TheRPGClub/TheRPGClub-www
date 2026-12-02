"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { libraryHref, LIBRARY_ROLES, type LibraryViewKey } from "@/lib/libraries/page";
import type { LibraryRole } from "@/lib/libraries/types";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

// A Company page's role switch (spec api#539): All / Developed / Published,
// opening on Developed and kept in the address (`?role=`), so the head's
// tally, the line and Progress all follow it, a viewed member's included.
export function RoleSwitch({
  companyId,
  role,
  view,
  member = null,
}: {
  companyId: number;
  role: LibraryRole;
  view: LibraryViewKey;
  member?: string | null;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <div className="flex items-center gap-3">
      <span id="library-role" className="font-label text-[0.8rem] font-bold tracking-[0.08em] text-faint-foreground">
        Games
      </span>
      <ToggleGroup
        aria-labelledby="library-role"
        aria-busy={pending}
        variant="outline"
        spacing={0}
        value={[role]}
        onValueChange={(next) => {
          const picked = next[0] as LibraryRole | undefined;
          if (picked && picked !== role)
            startTransition(() => router.push(libraryHref("company", companyId, { role: picked, view, member }), { scroll: false }));
        }}
      >
        {LIBRARY_ROLES.map(({ value, label }) => (
          <ToggleGroupItem key={value} value={value} className="px-3">
            {label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
