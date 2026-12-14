import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { useAnchor, type Align } from "./anchor.js";

export type PopoverProps = {
  label: string;
  align?: Align;
  /** Spread these props on the button that opens the panel. */
  trigger: (props: {
    ref: RefObject<HTMLButtonElement | null>;
    popoverTarget: string;
    "aria-haspopup": "dialog";
    "aria-expanded": boolean;
  }) => ReactNode;
  /** Mounted only while open. Close after committing a choice. */
  children: (close: () => void) => ReactNode;
};

export function focusPanel(el: HTMLElement) {
  // Reserve the list's opening size so filtering above the trigger keeps the field still.
  const list = el.querySelector<HTMLElement>(".gh-search-list");
  if (list) list.style.height = list.scrollHeight + "px";
  const first = el.querySelector<HTMLElement>(
    "input:enabled:not([type=hidden]), select:enabled, textarea:enabled, button:enabled:not(.gh-menu-back), a[href], [tabindex='0']",
  );
  (first ?? el).focus({ preventScroll: true });
}

/** A nonmodal panel for interactive controls. Use ActionMenu for a list of actions. */
export function Popover({
  label,
  align = "start",
  trigger,
  children,
}: PopoverProps) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  useAnchor(button, panel, open, align);
  useLayoutEffect(() => {
    const el = panel.current;
    if (!open || !el) return;
    focusPanel(el);
  }, [open]);
  function close() {
    panel.current?.hidePopover();
    button.current?.focus({ preventScroll: true });
  }
  return (
    <>
      {trigger({
        ref: button,
        popoverTarget: id,
        "aria-haspopup": "dialog",
        "aria-expanded": open,
      })}
      <div
        ref={panel}
        id={id}
        className="gh-popover"
        role="dialog"
        aria-label={label}
        popover="auto"
        tabIndex={-1}
        onToggle={(event) => {
          if (event.target === event.currentTarget)
            setOpen(event.newState === "open");
        }}
        onKeyDown={(event) => {
          if (
            event.key === "Escape" &&
            !event.defaultPrevented &&
            !event.nativeEvent.isComposing
          ) {
            event.preventDefault();
            event.stopPropagation();
            close();
          }
        }}
        onBlur={(event) => {
          if (
            event.relatedTarget &&
            !event.currentTarget.contains(event.relatedTarget) &&
            event.relatedTarget !== button.current
          )
            event.currentTarget.hidePopover();
        }}
      >
        {open && children(close)}
      </div>
    </>
  );
}
