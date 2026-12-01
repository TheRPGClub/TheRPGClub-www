import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { pollWhileVisible } from "./poll-while-visible";

// A stand-in for `document`: its visibility and the visibilitychange event.
function page() {
  const target = new EventTarget();
  return Object.assign(target, {
    visibilityState: "visible" as DocumentVisibilityState,
    show() {
      this.visibilityState = "visible";
      target.dispatchEvent(new Event("visibilitychange"));
    },
    hide() {
      this.visibilityState = "hidden";
      target.dispatchEvent(new Event("visibilitychange"));
    },
  });
}

describe("pollWhileVisible", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("asks every interval while the tab is visible, not at once", () => {
    const doc = page();
    const check = vi.fn();
    pollWhileVisible(check, 60_000, doc);
    expect(check).not.toHaveBeenCalled();
    vi.advanceTimersByTime(59_999);
    expect(check).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(check).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(60_000);
    expect(check).toHaveBeenCalledTimes(2);
  });

  it("pauses while the tab is hidden", () => {
    const doc = page();
    const check = vi.fn();
    pollWhileVisible(check, 60_000, doc);
    doc.hide();
    vi.advanceTimersByTime(10 * 60_000);
    expect(check).not.toHaveBeenCalled();
  });

  it("asks at once on coming back after an interval or more, then every interval again", () => {
    const doc = page();
    const check = vi.fn();
    pollWhileVisible(check, 60_000, doc);
    doc.hide();
    vi.advanceTimersByTime(5 * 60_000);
    doc.show();
    expect(check).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(60_000);
    expect(check).toHaveBeenCalledTimes(2);
  });

  it("waits out the rest of the interval on coming back sooner", () => {
    const doc = page();
    const check = vi.fn();
    pollWhileVisible(check, 60_000, doc);
    vi.advanceTimersByTime(20_000);
    doc.hide();
    vi.advanceTimersByTime(10_000);
    doc.show();
    expect(check).not.toHaveBeenCalled();
    vi.advanceTimersByTime(29_999);
    expect(check).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(check).toHaveBeenCalledTimes(1);
  });

  it("stops for good once stopped", () => {
    const doc = page();
    const check = vi.fn();
    const stop = pollWhileVisible(check, 60_000, doc);
    stop();
    doc.hide();
    doc.show();
    vi.advanceTimersByTime(10 * 60_000);
    expect(check).not.toHaveBeenCalled();
  });
});
