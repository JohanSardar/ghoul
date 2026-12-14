import { useEffect, useId, useRef, type ReactNode } from "react";
import { IconButton } from "./button.js";

const CONTROL =
  'input:not([type="hidden"]), select, textarea, button, a[href], [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';

export type DialogProps = {
  open: boolean;
  /** Start at the top of material to review, or at the first enabled control (default). */
  initialFocus?: "content" | "first";
  /** Visible heading that also names the dialog. */
  title: string;
  /** Called for Escape, the close button and a press outside the panel. */
  onClose: () => void;
  /** Content. A trailing `<footer>` becomes the action row. */
  children: ReactNode;
};

/** A modal dialog. Focus moves inside, the page behind is inert and focus returns on close. */
export function Dialog({
  open,
  title,
  initialFocus,
  onClose,
  children,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const body = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  const wanted = useRef(false);
  const pressedOutside = useRef(false);
  useEffect(() => {
    close.current = onClose;
  });
  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    const returnTo = document.activeElement;
    wanted.current = true;
    if (!dialog.open) dialog.showModal();
    const panel = body.current!;
    if (panel.hasAttribute("tabindex")) {
      panel.scrollTop = 0;
      panel.focus({ preventScroll: true });
    } else {
      const first = Array.from(
        panel.querySelectorAll<HTMLElement>(CONTROL),
      ).find(
        (el) => !el.matches(":disabled") && el.checkVisibility?.() !== false,
      );
      (first ?? dialog.querySelector<HTMLElement>("[data-dismiss]"))?.focus();
    }
    return () => {
      wanted.current = false;
      dialog.close();
      const now = document.activeElement;
      if (
        returnTo instanceof HTMLElement &&
        returnTo.isConnected &&
        (!now || now === document.body || dialog.contains(now))
      )
        returnTo.focus({ preventScroll: true });
    };
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="gh-dialog"
      aria-labelledby={titleId}
      onCancel={(event) => {
        if (event.currentTarget !== event.target) return;
        event.preventDefault();
        close.current();
      }}
      onClose={(event) => {
        if (event.currentTarget !== event.target) return;
        // The browser can close a modal on its own, such as a repeated Escape.
        if (wanted.current) close.current();
      }}
      onPointerDown={(event) => {
        pressedOutside.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (pressedOutside.current && event.target === event.currentTarget)
          close.current();
        pressedOutside.current = false;
      }}
    >
      <div className="gh-dialog-panel">
        <h2 id={titleId}>{title}</h2>
        <div
          className="gh-dialog-body"
          ref={body}
          tabIndex={initialFocus === "content" ? -1 : undefined}
        >
          {children}
        </div>
        <IconButton
          label="Close"
          variant="quiet"
          size="small"
          data-dismiss=""
          onClick={() => close.current()}
        >
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path
              d="m4 4 8 8m0-8-8 8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </IconButton>
      </div>
    </dialog>
  );
}
