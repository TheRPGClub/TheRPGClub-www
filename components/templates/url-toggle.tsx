"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export interface UrlToggleOption {
  value: string;
  label: string;
  // The page's URL with this option picked.
  href: string;
}

// A label-caps name beside a joined `outline` ToggleGroup whose options are
// addresses: picking one goes there (an index's Sort, a Company index's
// Games role). The server writes each href, so the URL stays the state.
export function UrlToggle({
  id,
  label,
  value,
  options,
  size,
  className,
}: {
  id: string;
  label: string;
  value: string;
  options: readonly UrlToggleOption[];
  size?: "default" | "lg";
  // Layout only: where the row sits.
  className?: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span id={id} className="font-label text-[0.8rem] font-bold tracking-[0.08em] text-faint-foreground">
        {label}
      </span>
      <ToggleGroup
        aria-labelledby={id}
        aria-busy={pending}
        variant="outline"
        size={size}
        spacing={0}
        value={[value]}
        onValueChange={(next) => {
          const picked = options.find((o) => o.value === next[0]);
          if (picked && picked.value !== value) startTransition(() => router.push(picked.href, { scroll: false }));
        }}
      >
        {options.map((option) => (
          <ToggleGroupItem key={option.value} value={option.value} className="px-3">
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
