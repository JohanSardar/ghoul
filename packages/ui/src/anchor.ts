import { useCallback, useLayoutEffect, type RefObject } from "react";

const GAP = 4;
const EDGE = 8;

export type Align = "start" | "end";

/** Keep a top-layer control beside its trigger, including inside a scrolling dialog. */
export function useAnchor(
  button: RefObject<HTMLElement | null>,
  panel: RefObject<HTMLElement | null>,
  open: boolean,
  align: Align,
) {
  const place = useCallback(() => {
    const anchor = button.current?.getBoundingClientRect();
    const m = panel.current;
    if (!anchor || !m?.matches(":popover-open")) return;
    const view = window.visualViewport;
    const x = view?.offsetLeft ?? 0;
    const y = view?.offsetTop ?? 0;
    const width = view?.width ?? document.documentElement.clientWidth;
    const height = view?.height ?? window.innerHeight;
    const scrolled = m.scrollTop;
    m.style.maxHeight = "";
    const natural = m.offsetHeight;
    const below = y + height - anchor.bottom - GAP - EDGE;
    const above = anchor.top - y - GAP - EDGE;
    const up = natural > below && above > below;
    const room = Math.max(up ? above : below, 0);
    const used = Math.min(natural, room);
    m.style.maxHeight = natural > room ? room + "px" : "";
    m.scrollTop = scrolled;
    const rtl = getComputedStyle(m).direction === "rtl";
    const w = m.offsetWidth;
    const start = (align === "end") !== rtl ? anchor.right - w : anchor.left;
    const left = Math.max(x + EDGE, Math.min(start, x + width - EDGE - w));
    const top = up ? anchor.top - GAP - used : anchor.bottom + GAP;
    m.style.left = left + "px";
    m.style.top =
      Math.max(y + EDGE, Math.min(top, y + height - EDGE - used)) + "px";
    m.style.transformOrigin =
      anchor.left + anchor.width / 2 - left + "px " + (up ? "100%" : "0");
  }, [align, button, panel]);
  useLayoutEffect(() => {
    const m = panel.current;
    const trigger = button.current;
    if (!open || !m || !trigger) return;
    place();
    const update = (event: Event) => {
      if (event.target instanceof Node && m.contains(event.target)) return;
      place();
    };
    const observer = new ResizeObserver(place);
    observer.observe(trigger);
    observer.observe(m);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", update, true);
    window.visualViewport?.addEventListener("resize", place);
    window.visualViewport?.addEventListener("scroll", place);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", update, true);
      window.visualViewport?.removeEventListener("resize", place);
      window.visualViewport?.removeEventListener("scroll", place);
    };
  }, [open, place, panel, button]);
  return place;
}
