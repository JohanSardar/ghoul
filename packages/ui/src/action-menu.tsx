import {
  Fragment,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Button, type Size, type Variant } from "./button.js";
import { Checkmark } from "./checkmark.js";
import { focusPanel } from "./popover.js";
import { useAnchor, type Align } from "./anchor.js";

type Entry = {
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  /** Begin a visually separate group in the list. */
  separator?: boolean;
  /** Current setting or secondary information. */
  detail?: string;
  /** Supporting text below the label. Included in the accessible name. */
  description?: string;
};
export type ActionMenuItem = Entry & {
  /** Pass a boolean for every item in a single-choice set. */
  selected?: boolean;
  onSelect: () => void;
  /** Shown beside the label. The consumer handles the key itself. */
  shortcut?: string;
};
type Page = Entry & {
  /** A more specific heading and accessible name for the opened panel. */
  panelTitle?: string;
  /** Show choices or custom controls in place of the original menu. */
  panel: readonly ActionMenuItem[] | ((close: () => void) => ReactNode);
};
export type ActionMenuProps = {
  /** Names the trigger and the menu. */
  label: string;
  /** Text, an icon, or an icon with text. Text stays the trigger's visible name. */
  trigger: ReactNode;
  /**
   * A square button named by `label`. On by default unless `trigger` is text.
   * Pass `false` for an icon with text: the button fits its content and its
   * name is `label` followed by the visible text.
   */
  iconOnly?: boolean;
  items: readonly (ActionMenuItem | Page)[];
  align?: Align;
  variant?: Variant;
  size?: Size;
};

/** A button that opens a list of actions anchored to it. */
export function ActionMenu({
  label,
  trigger,
  iconOnly,
  items,
  align = "start",
  variant = "quiet",
  size = "medium",
}: ActionMenuProps) {
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const [open, setOpen] = useState(false);
  const text = typeof trigger === "string" || typeof trigger === "number";
  const icon = iconOnly ?? !text;
  const [inside, setInside] = useState<string>();
  const backTo = useRef(0);
  const page = items.find(
    (item): item is Page => "panel" in item && item.label === inside,
  );
  const custom = typeof page?.panel === "function" ? page.panel : undefined;
  const rows = page && typeof page.panel !== "function" ? page.panel : items;
  const icons = rows.some((item) => item.icon);
  const selected = rows.findIndex(
    (item) => "selected" in item && item.selected,
  );
  const start = selected < 0 ? 0 : selected;

  const entries = () =>
    Array.from(
      menu.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]') ?? [],
    );
  const focusAt = (index: number) => {
    const all = entries();
    all[(index + all.length) % all.length]?.focus({ preventScroll: false });
  };
  const place = useAnchor(button, menu, open, align);
  const show = (focus: "first" | "last" | "current") => {
    const m = menu.current;
    if (!m) return;
    if (!m.matches(":popover-open")) m.showPopover();
    place();
    focusAt(focus === "current" ? start : focus === "first" ? 0 : -1);
  };
  const hide = () => {
    const m = menu.current;
    if (m?.matches(":popover-open")) m.hidePopover();
    button.current?.focus({ preventScroll: true });
  };

  useLayoutEffect(() => {
    const panel = menu.current;
    if (!panel?.matches(":popover-open")) return;
    panel.scrollTop = 0;
    place();
    if (custom) focusPanel(panel);
    else focusAt(page ? start : backTo.current);
  }, [inside]);

  function onMenuKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.nativeEvent.isComposing) return;
    const all = entries();
    const at = all.indexOf(document.activeElement as HTMLElement);
    const key = event.key;
    if (key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      if (page) setInside(undefined);
      else hide();
    } else if (custom) return;
    else if (key === "ArrowLeft" && page) {
      event.preventDefault();
      setInside(undefined);
    } else if (key === "ArrowRight" && rows[at] && "panel" in rows[at]) {
      event.preventDefault();
      all[at].click();
    } else if (key === "Tab") {
      hide();
    } else if (key === "ArrowDown" || key === "ArrowUp") {
      event.preventDefault();
      focusAt(at + (key === "ArrowDown" ? 1 : -1));
    } else if (key === "Home" || key === "End") {
      event.preventDefault();
      focusAt(key === "Home" ? 0 : -1);
    } else if (
      key.length === 1 &&
      key !== " " &&
      !event.altKey &&
      !event.ctrlKey &&
      !event.metaKey
    ) {
      const letter = key.toLocaleLowerCase();
      for (let step = 1; step <= all.length; step++) {
        const next = (at + step) % all.length;
        if (rows[next]?.label.toLocaleLowerCase().startsWith(letter)) {
          event.preventDefault();
          focusAt(next);
          break;
        }
      }
    }
  }

  return (
    <>
      <Button
        ref={button}
        id={id + "button"}
        variant={icon ? "quiet" : variant}
        size={size}
        data-icon={icon ? "" : undefined}
        aria-label={icon ? label : undefined}
        aria-labelledby={
          icon || text ? undefined : id + "name " + id + "button"
        }
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id + "menu"}
        onPointerDown={() => {
          wasOpen.current = open;
        }}
        onClick={() => {
          if (wasOpen.current || open) hide();
          else show("current");
          wasOpen.current = false;
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            show(event.key === "ArrowDown" ? "first" : "last");
          }
        }}
      >
        {trigger}
      </Button>
      {!icon && !text && (
        <span id={id + "name"} hidden>
          {label}
        </span>
      )}
      <div
        ref={menu}
        id={id + "menu"}
        className={custom ? "gh-popover" : "gh-menu"}
        role={custom ? "dialog" : "menu"}
        aria-label={page?.panelTitle ?? page?.label ?? label}
        onBlur={(event) => {
          if (
            event.relatedTarget &&
            !event.currentTarget.contains(event.relatedTarget) &&
            event.relatedTarget !== button.current
          )
            event.currentTarget.hidePopover();
        }}
        popover="auto"
        onKeyDown={onMenuKey}
        onToggle={(event) => {
          if (event.currentTarget !== event.target) return;
          const opened = event.newState === "open";
          if (!opened) setInside(undefined);
          setOpen(opened);
          const now = document.activeElement;
          if (
            !opened &&
            (!now || now === document.body || menu.current?.contains(now))
          )
            button.current?.focus({ preventScroll: true });
        }}
      >
        {page && (
          <button
            type="button"
            className="gh-menu-back"
            aria-label={"Back to " + label}
            onClick={() => setInside(undefined)}
          >
            <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
              <path
                d="M13 8H3m4-4L3 8l4 4"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span data-slot="label">{page.panelTitle ?? page.label}</span>
          </button>
        )}
        {custom
          ? custom(hide)
          : rows.map((item, index) => (
              <Fragment key={index}>
                {!!index && item.separator && <hr />}
                <button
                  aria-haspopup={
                    "panel" in item
                      ? typeof item.panel === "function"
                        ? "dialog"
                        : "menu"
                      : undefined
                  }
                  type="button"
                  role={
                    "selected" in item && item.selected !== undefined
                      ? "menuitemradio"
                      : "menuitem"
                  }
                  aria-checked={"selected" in item ? item.selected : undefined}
                  tabIndex={-1}
                  aria-disabled={item.disabled || undefined}
                  onPointerMove={(event) => {
                    if (document.activeElement !== event.currentTarget)
                      event.currentTarget.focus({ preventScroll: true });
                  }}
                  onClick={() => {
                    if (item.disabled) return;
                    if ("panel" in item) {
                      backTo.current = index;
                      setInside(item.label);
                    } else {
                      hide();
                      item.onSelect();
                    }
                  }}
                >
                  {icons && <span data-slot="icon">{item.icon}</span>}
                  <span data-slot="label">
                    {item.label}
                    {item.description && (
                      <span data-slot="description" dir="auto">
                        {item.description}
                      </span>
                    )}
                  </span>
                  {item.detail && <span data-slot="detail">{item.detail}</span>}
                  {"selected" in item && item.selected && <Checkmark />}
                  {"panel" in item ? (
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                    >
                      <path
                        d="m6 4 4 4-4 4"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    item.shortcut && <kbd>{item.shortcut}</kbd>
                  )}
                </button>
              </Fragment>
            ))}
      </div>
    </>
  );
}
