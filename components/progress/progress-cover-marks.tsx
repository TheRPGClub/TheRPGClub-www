import { markStack, type ProgressMark } from "@/lib/progress/meter";
import { cn } from "@/lib/utils";
import { MemberMark } from "@/components/challenges/host-badge";

// Who completed a wall cover's game (a Library's wall, design pick www#277):
// the first three members' marks overlapping, the viewer's ringed, then
// "+N"; "No one yet" when nobody has. Hovering names them all; the cover's
// link says the count for screen readers.
export function ProgressCoverMarks({ marks }: { marks: ProgressMark[] }) {
  if (marks.length === 0) {
    return (
      <p
        aria-hidden
        data-slot="progress-cover-marks"
        data-empty
        className="font-label mt-1.5 text-[0.66rem] leading-[18px] font-bold tracking-[0.07em] text-faint-foreground"
      >
        No one yet
      </p>
    );
  }
  const { shown, more } = markStack(marks);
  return (
    <p aria-hidden data-slot="progress-cover-marks" title={marks.map((m) => m.name).join(", ")} className="mt-1.5 flex items-center">
      {shown.map((m, i) => (
        <span
          key={m.user_id}
          data-slot="progress-cover-mark"
          data-you={m.you || undefined}
          className={cn(
            "rounded-full shadow-[0_0_0_1.5px_var(--color-background)]",
            i > 0 && "-ml-1.5",
            m.you && "z-[1] shadow-[0_0_0_1.5px_var(--color-background),0_0_0_3px_var(--color-highlight)]",
          )}
        >
          <MemberMark name={m.name} src={m.src} size={18} />
        </span>
      ))}
      {more > 0 && (
        <span className="font-label ml-1.5 text-[0.7rem] leading-none font-bold tracking-[0.04em] text-dim-foreground">+{more}</span>
      )}
    </p>
  );
}
