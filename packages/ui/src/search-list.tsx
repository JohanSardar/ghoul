import {
  memo,
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { Checkmark } from "./checkmark.js";

export type SearchListItem = {
  /** Stable across renders. Keeps the highlight on the same row. */
  id: string;
  label: string;
  /** Secondary text, such as a provider or a kind. */
  detail?: string;
  icon?: ReactNode;
  /** The current choice. Shows a check and is announced as selected. */
  selected?: boolean;
  onSelect: () => void;
};
export type SearchListProps = {
  /** Names the search field and the list. */
  label: string;
  placeholder?: string;
  query: string;
  onQuery: (query: string) => void;
  /** Every match, already filtered and ordered. All are shown. */
  items: readonly SearchListItem[];
  /** Shown when `items` is empty. */
  empty?: ReactNode;
};

/**
 * A search field above the rows it filters. Focus stays in the field: arrows
 * move the highlight, Enter chooses it and Escape clears the text first.
 */
export function SearchList({
  label,
  placeholder,
  query,
  onQuery,
  items,
  empty = "No matches",
}: SearchListProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const pointer = useRef("");
  const chosen = items.find((item) => item.selected)?.id;
  const choice = useRef(chosen);
  useLayoutEffect(() => {
    choice.current = chosen;
  });
  // The current choice when the list appears, then the first row after every
  // change to the text, then wherever keys or the pointer move it.
  const [active, setActive] = useState(chosen);
  const [seen, setSeen] = useState(query);
  const [reveal, setReveal] = useState(0);
  if (seen !== query) {
    setSeen(query);
    setActive(undefined);
    setReveal((n) => n + 1);
  }
  const found = items.findIndex((item) => item.id === active);
  const at = found < 0 ? 0 : found;
  const current = items[at];

  const move = (index: number) => {
    const next = items[(index + items.length) % items.length];
    if (!next) return;
    setActive(next.id);
    setReveal((n) => n + 1);
  };
  const point = useCallback((to: string, x: number, y: number) => {
    // Content scrolling under a still pointer is not a move.
    const where = x + "," + y;
    if (pointer.current === where) return;
    pointer.current = where;
    setActive(to);
  }, []);

  // Keep the highlighted row in view without scrolling the dialog or page.
  // Runs after keys, a new query and each time the list appears.
  useLayoutEffect(() => {
    const l = list.current;
    if (!l) return;
    const row = l.querySelector<HTMLElement>("[data-active]");
    if (!row || at === 0) {
      l.scrollTop = 0;
      return;
    }
    const pad = parseFloat(getComputedStyle(l).scrollPaddingTop) || 0;
    const top = row.offsetTop - pad;
    const bottom = row.offsetTop + row.offsetHeight + pad;
    if (top < l.scrollTop || row.offsetHeight >= l.clientHeight)
      l.scrollTop = top;
    else if (bottom > l.scrollTop + l.clientHeight)
      l.scrollTop = bottom - l.clientHeight;
  }, [reveal]);

  // A dialog can keep its content mounted while closed. Start again on open.
  useLayoutEffect(() => {
    const l = list.current;
    if (!l) return;
    let shown = l.offsetHeight > 0;
    const watch = new ResizeObserver(() => {
      const now = l.offsetHeight > 0;
      if (now && !shown) {
        setActive(choice.current);
        setReveal((n) => n + 1);
      }
      shown = now;
    });
    watch.observe(l);
    return () => watch.disconnect();
  }, []);

  function onKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    const key = event.key;
    if (key === "ArrowDown" || key === "ArrowUp") {
      event.preventDefault();
      move(at + (key === "ArrowDown" ? 1 : -1));
    } else if (key === "PageDown" || key === "PageUp") {
      event.preventDefault();
      const l = list.current;
      const row = l?.querySelector<HTMLElement>("[data-active]");
      const rows = row?.parentElement?.children;
      if (!l || !row || !rows) return;
      const direction = key === "PageDown" ? 1 : -1;
      const distance = Math.max(0, l.clientHeight - row.offsetHeight);
      let next = at;
      while (rows[next + direction]) {
        const sibling = rows[next + direction] as HTMLElement;
        if (
          next !== at &&
          Math.abs(sibling.offsetTop - row.offsetTop) > distance
        )
          break;
        next += direction;
      }
      move(next);
    } else if (key === "Enter") {
      event.preventDefault();
      current?.onSelect();
    } else if (key === "Escape" && query) {
      // The first press clears the text. The next one reaches the dialog.
      event.preventDefault();
      event.stopPropagation();
      onQuery("");
    }
  }

  return (
    <div className="gh-search">
      <div className="gh-search-field">
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
          <circle
            cx="7"
            cy="7"
            r="4.75"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="m10.5 10.5 3 3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <input
          ref={input}
          type="text"
          role="combobox"
          aria-label={label}
          aria-expanded="true"
          aria-controls={id + "list"}
          aria-autocomplete="list"
          aria-activedescendant={current ? id + at : undefined}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          placeholder={placeholder}
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          onKeyDown={onKey}
        />
        {query && (
          <button
            type="button"
            className="gh-search-clear"
            aria-label="Clear"
            title="Clear"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              onQuery("");
              input.current?.focus();
            }}
          >
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path
                d="m4.5 4.5 7 7m0-7-7 7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}
      </div>
      <div
        ref={list}
        className="gh-search-list"
        // Chrome would make this scroller a Tab stop. The field's keys move
        // through the rows instead.
        tabIndex={-1}
        // Inline, keep the caret in place. In dialogs let the browser
        // register pointer focus before it restores focus to the trigger.
        onMouseDown={(event) => {
          if (!event.currentTarget.closest("dialog")) event.preventDefault();
        }}
        onFocus={(event) => {
          if (event.target === event.currentTarget)
            input.current?.focus({ preventScroll: true });
        }}
      >
        <div id={id + "list"} role="listbox" aria-label={label}>
          {items.map((item, index) => (
            <Row
              key={item.id}
              id={id + index}
              item={item}
              active={index === at}
              onPoint={point}
            />
          ))}
        </div>
        <div className="gh-search-empty" role="status">
          {!items.length && empty}
        </div>
      </div>
    </div>
  );
}

const Row = memo(function Row({
  id,
  item,
  active,
  onPoint,
}: {
  id: string;
  item: SearchListItem;
  active: boolean;
  onPoint: (id: string, x: number, y: number) => void;
}) {
  return (
    <div
      id={id}
      role="option"
      aria-selected={item.selected || undefined}
      aria-labelledby={id + "l"}
      aria-describedby={item.detail ? id + "d" : undefined}
      data-active={active || undefined}
      onPointerMove={(event) => {
        if (!active) onPoint(item.id, event.clientX, event.clientY);
      }}
      onClick={item.onSelect}
    >
      {item.icon && <span data-slot="icon">{item.icon}</span>}
      <span data-slot="label" id={id + "l"}>
        {item.label}
      </span>
      {item.detail && (
        <span data-slot="detail" id={id + "d"}>
          {item.detail}
        </span>
      )}
      {item.selected && <Checkmark />}
    </div>
  );
});
