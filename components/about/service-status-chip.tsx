import { SERVICE_WORDS, type ServiceStatus } from "@/lib/service-status";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

// The state's dot: filled for Online and Offline, a hollow ring for Unknown.
function StatusDot({ state }: Pick<ServiceStatus, "state">) {
  return (
    <span
      aria-hidden
      data-slot="service-status-dot"
      className={cn(
        "inline-block size-2.5 shrink-0 rounded-full",
        state === "online" && "bg-ok",
        state === "offline" && "bg-destructive",
        state === "unknown" && "ring-2 ring-faint-foreground ring-inset",
      )}
    />
  );
}

// A band's service status after its title (spec api#535, owner pick
// "Outlined chip"): a dot and the state's word in a 1px outlined pill, in
// done green (Online), destructive (Offline) or the strong rule (Unknown).
// The detail ("Last checked 12s ago") is the tooltip and, with the word,
// the accessible name, so colour is never the only signal. Aero draws it as
// a gel badge by `data-slot` and `data-state`.
export function ServiceStatusChip({ status }: { status: ServiceStatus }) {
  const word = SERVICE_WORDS[status.state];
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <span
            tabIndex={0}
            role="status"
            aria-label={`${word}: ${status.detail}`}
            data-slot="service-status"
            data-state={status.state}
            className={cn(
              "font-label inline-flex items-center gap-2 rounded-full px-2.5 py-0.5 text-sm ring-1 ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight",
              status.state === "online" && "text-ok ring-ok",
              status.state === "offline" && "text-destructive ring-destructive",
              status.state === "unknown" && "text-faint-foreground ring-border-strong",
            )}
          >
            <StatusDot state={status.state} />
            {word}
          </span>
        }
      />
      <TooltipContent>
        <span className="flex flex-col gap-0.5 py-0.5">
          <span className="font-semibold">{word}</span>
          <span>{status.detail}</span>
        </span>
      </TooltipContent>
    </Tooltip>
  );
}
