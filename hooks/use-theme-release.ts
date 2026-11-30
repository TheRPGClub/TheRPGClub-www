"use client";

import { useState, useTransition } from "react";
import { setThemeReleaseAction } from "@/app/actions/theme-releases";
import { releaseStep, type ThemeReleaseEntry } from "@/lib/theme-releases";

// One Theme's release strip on the desk: the unrelease confirm, the save in
// flight and its error. Releasing saves on pick; unreleasing a Theme Members
// chose opens the confirm first (releaseStep). `stamped` is set by a release
// that changed something, for the Theme to play its stamp on the strip.
export function useThemeRelease(entry: ThemeReleaseEntry, onSaved: (entry: ThemeReleaseEntry) => void) {
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState<boolean | null>(null);
  const [stamped, setStamped] = useState(false);
  const [, startTransition] = useTransition();
  const busy = saving !== null;

  const save = (released: boolean) => {
    // One change at a time: a second click while saving is dropped.
    if (busy) return;
    setError(null);
    setStamped(false);
    setSaving(released);
    startTransition(async () => {
      let result: Awaited<ReturnType<typeof setThemeReleaseAction>>;
      try {
        result = await setThemeReleaseAction(entry.key, released);
      } catch {
        result = { ok: false, error: "Couldn't reach the club's server. Nothing changed." };
      }
      setSaving(null);
      if (result.ok) {
        setConfirming(false);
        setStamped(released && result.changed !== false);
        if (result.entry) onSaved(result.entry);
      } else {
        setError(result.error ?? "Couldn't save the change. Try again.");
      }
    });
  };

  const pick = (released: boolean) => {
    if (busy) return;
    const step = releaseStep(entry, released);
    if (step === "confirm") {
      setError(null);
      setConfirming(true);
      return;
    }
    setConfirming(false);
    if (step === "save") save(released);
  };

  const cancel = () => {
    setConfirming(false);
    setError(null);
  };

  return { confirming, error, busy, stamped, shown: saving ?? entry.released, pick, save, cancel };
}
