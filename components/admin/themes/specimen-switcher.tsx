"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SPECIMEN_PAGE_KEYS, SPECIMEN_PAGES, type SpecimenPage } from "@/lib/theme-preview";

// Which page every specimen shows (Dashboard, Settings, GOTM history), as
// chip tabs between the Themes Feature bar and the sheet. Each Theme draws
// the chips its own way (the Tabs primitive's `chip` variant).
export function SpecimenSwitcher({ value, onChange }: { value: SpecimenPage; onChange: (next: SpecimenPage) => void }) {
  return (
    <Tabs value={value} onValueChange={(next) => onChange(next as SpecimenPage)} className="mt-6 gap-0">
      <TabsList variant="chip" aria-label="Page shown in each specimen" className="flex-wrap justify-start">
        {SPECIMEN_PAGE_KEYS.map((key) => (
          <TabsTrigger key={key} value={key} className="h-8 flex-none px-3 text-[0.85rem]">
            {SPECIMEN_PAGES[key].label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
