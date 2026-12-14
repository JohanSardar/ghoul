import { useLayoutEffect, useRef, useState } from "react";

type Pane = { min: number; width: number; max?: number };
export type WorkspaceOptions = {
  /** Smallest readable width of the primary view beside other panes. */
  mainMin: number;
  /** Space between docked regions, in CSS pixels. */
  gap: number;
  navigation?: Pane & { pinned: boolean };
  /** Omit width for a half-width detail workspace. */
  detail?: { min: number; width?: number; preferredMin?: number };
  /** A pair inside the main view, after its inline borders and padding. */
  pair?: { min: number; share: number; inset?: number };
};
export type PaneSize = { min: number; max: number; width: number };

function fit(min: number, width: number, max: number): PaneSize {
  return { min, max, width: Math.min(max, Math.max(min, Math.round(width))) };
}

/** A projection of user choices onto today's space. Never persist a fitted width. */
export function fitWorkspace(available: number, options: WorkspaceOptions) {
  const { mainMin, gap, navigation, detail, pair } = options;
  const width = Math.max(0, Math.floor(available));
  const panel = detail ? gap + detail.min : 0;
  const detailOnly = !!detail && width < mainMin + panel;
  const inset = pair?.inset ?? 0;
  const paired =
    !!pair && width >= Math.max(mainMin, 2 * pair.min + inset) + panel;
  const reserved = paired ? Math.max(mainMin, 2 * pair.min + inset) : mainMin;
  // Give up navigation before a second document, and the second document
  // before the active detail. Shrinking must never bring navigation back.
  const room =
    width -
    reserved -
    gap -
    (detail ? gap + Math.max(detail.min, detail.preferredMin ?? 0) : 0);
  const canDock = !!navigation && (!pair || paired) && room >= navigation.min;
  const nav =
    canDock && navigation.pinned
      ? fit(
          navigation.min,
          navigation.width,
          Math.min(room, navigation.max ?? room),
        )
      : undefined;
  const remaining = width - (nav ? nav.width + gap : 0);
  const side =
    detail && !detailOnly
      ? fit(detail.min, detail.width ?? width / 2, remaining - gap - reserved)
      : undefined;
  const main = detailOnly ? 0 : remaining - (side ? side.width + gap : 0);
  const inner = main - inset;
  const split = paired
    ? fit(pair.min, inner * pair.share, inner - pair.min)
    : undefined;
  return { canDock, nav, side, main, detailOnly, split };
}

/** Observe the frame's content box, including when embedded in another pane. */
export function useWorkspaceLayout(options: WorkspaceOptions) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number>();
  useLayoutEffect(() => {
    const frame = ref.current!;
    const style = getComputedStyle(frame);
    setWidth(
      frame.clientWidth -
        parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight),
    );
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);
  return {
    ref,
    measured: width !== undefined,
    ...fitWorkspace(width ?? 0, options),
  };
}

type DividerProps = {
  label: string;
  size: PaneSize;
  /** Which side of this separator the resized region occupies. */
  side: "left" | "right";
  onResize: (pixels: number) => void;
  onReset: () => void;
  className?: string;
};

/** Position this handle at the edge of the region. Report only deliberate changes. */
export function PaneDivider({
  label,
  size,
  side,
  onResize,
  onReset,
  className,
}: DividerProps) {
  const drag = useRef<{ x: number; start: number } | null>(null);
  const direction = side === "right" ? -1 : 1;
  const { min, width, max } = size;
  function change(next: number) {
    const value = fit(min, next, max).width;
    if (value !== width) onResize(value);
  }
  return (
    <div
      role="separator"
      aria-label={label}
      aria-orientation="vertical"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={width}
      aria-valuetext={width + " pixels"}
      tabIndex={0}
      className={["gh-divider", className].filter(Boolean).join(" ")}
      title="Drag to resize · Double-click to reset"
      onPointerDown={(e) => {
        if (e.button !== 0 || !e.isPrimary) return;
        e.preventDefault();
        e.currentTarget.focus({ preventScroll: true });
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { x: e.clientX, start: width };
      }}
      onPointerMove={(e) => {
        const start = drag.current;
        if (start && e.currentTarget.hasPointerCapture(e.pointerId))
          change(start.start + direction * (e.clientX - start.x));
      }}
      onLostPointerCapture={() => {
        drag.current = null;
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          onReset();
          return;
        }
        const next = {
          ArrowLeft: width - direction * 12,
          ArrowRight: width + direction * 12,
          Home: min,
          End: max,
        }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        change(next);
      }}
      onDoubleClick={onReset}
    />
  );
}
