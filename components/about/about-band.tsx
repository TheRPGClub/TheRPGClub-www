import type { ReactNode } from "react";
import { SectionHeading } from "@/components/templates/page-header";

// One About band: a section heading over its row. `count` sits after the
// title (the Site, API and Bot bands' service status, www#274) and `action`
// at the heading's far right (the repos' licence, a band's version). Aero
// draws each band as its own glass window by `data-slot`.
export function AboutBand({
  title,
  count,
  action,
  children,
}: {
  title: ReactNode;
  count?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section data-slot="about-band" className="space-y-8">
      <SectionHeading title={title} count={count} action={action} />
      {children}
    </section>
  );
}
