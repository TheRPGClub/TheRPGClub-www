"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { ServiceKey, Statuses } from "@/lib/service-status";
import { useServiceStatuses } from "@/hooks/use-service-statuses";
import { ServiceStatusChip } from "@/components/about/service-status-chip";

const StatusesContext = createContext<Statuses | null>(null);

// Holds the About page's service status: the server's render, refreshed
// once a minute while the tab is visible (hooks/use-service-statuses). The
// bands under it stay server-rendered; only their chips read it. The page
// keys it on the server's check time, so a fresher render replaces it.
export function ServiceStatusesProvider({ initial, children }: { initial: Statuses; children: ReactNode }) {
  const statuses = useServiceStatuses(initial);
  return <StatusesContext value={statuses}>{children}</StatusesContext>;
}

// One band's status chip (Site, API or Bot), kept current by the provider.
export function LiveServiceStatus({ service }: { service: ServiceKey }) {
  const statuses = useContext(StatusesContext);
  return statuses && <ServiceStatusChip status={statuses[service]} />;
}
