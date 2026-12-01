// The part of `document` the poll reads (a stand-in in tests).
type VisibilityTarget = Pick<Document, "visibilityState" | "addEventListener" | "removeEventListener">;

/**
 * Calls `check` every `everyMs` while the tab is visible, and never while it
 * is hidden: hiding the tab stops the timer, and showing it again asks at
 * once when a whole interval has passed since the last ask, else waits out
 * the rest. The first ask is one interval after starting (the page drew the
 * current answer). Returns the stop function.
 */
export function pollWhileVisible(check: () => void, everyMs: number, doc: VisibilityTarget = document) {
  let last = Date.now();
  let timer: ReturnType<typeof setTimeout> | undefined;

  const ask = () => {
    last = Date.now();
    check();
    schedule();
  };
  const schedule = () => {
    clearTimeout(timer);
    timer = undefined;
    if (doc.visibilityState === "hidden") return;
    const wait = last + everyMs - Date.now();
    if (wait <= 0) ask();
    else timer = setTimeout(ask, wait);
  };

  doc.addEventListener("visibilitychange", schedule);
  schedule();
  return () => {
    clearTimeout(timer);
    doc.removeEventListener("visibilitychange", schedule);
  };
}
