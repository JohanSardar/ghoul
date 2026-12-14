import { useState, type ReactNode } from "react";
import { WorkspaceExample } from "./workspace";
import { createRoot } from "react-dom/client";
import {
  AppWindow,
  ArrowRight,
  CaseSensitive,
  Check,
  Copy,
  Ellipsis,
  Menu,
  MousePointer2,
  Pencil,
  Pin,
  RotateCcw,
  Search,
  Sun,
  Moon,
  ToggleRight,
  Trash2,
} from "lucide-react";
import "@fontsource-variable/inter/index.css";
import {
  ActionMenu,
  Button,
  Dialog,
  IconButton,
  TextField,
  Switch,
} from "@ghoul/ui";
import "@ghoul/ui/style.css";
import "./studio.css";
import {
  SearchExample,
  defaults,
  places,
  searchCode,
  uses,
  type Place,
  type Use,
} from "./search";

const library = {
  Button: {
    name: "Button",
    icon: MousePointer2,
    description: "Trigger an action with a clear label and visual emphasis.",
    label: "Continue",
  },
  TextField: {
    name: "Text field",
    icon: CaseSensitive,
    description: "Collect a single line of text with a visible label.",
    label: "Display name",
  },
  Switch: {
    name: "Switch",
    icon: ToggleRight,
    description: "Turn a setting on or off immediately.",
    label: "Notifications",
  },
  Dialog: {
    name: "Dialog",
    icon: AppWindow,
    description: "Ask for one focused decision without leaving the page.",
    label: "Rename conversation",
  },
  ActionMenu: {
    name: "Action menu",
    icon: Menu,
    description: "Offer the actions for one object in a compact list.",
    label: "Message actions",
  },
  SearchList: {
    name: "Search list",
    icon: Search,
    description: "Find one row in a long list while typing stays in the field.",
    label: defaults.models.label,
  },
};
type Kind = keyof typeof library;
const sizes = ["small", "medium", "large"] as const;
const variants = ["solid", "outline", "quiet"] as const;
const positions = ["start", "center", "end"] as const;
const alignments = ["start", "end"] as const;
const triggers = ["icon", "icon and text"] as const;
const effects = [
  "The new name appears in the sidebar, in search results and in the window title.",
  "People you shared the conversation with see the new name the next time it loads.",
  "Links to the conversation keep working because they use its identifier.",
  "Rinks that refer to the conversation by name will see the new name in their context.",
  "Earlier names stay in the conversation history so you can find it by either name.",
  "You can rename it again at any time from the same menu.",
];

function Options<T extends string>({
  label,
  values,
  value,
  onChange,
}: {
  label: string;
  values: readonly T[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="option">
      <span>{label}</span>
      <div role="group" aria-label={label}>
        {values.map((v) => (
          <Button
            key={v}
            size="small"
            variant="quiet"
            aria-pressed={v === value}
            onClick={() => onChange(v)}
          >
            {v[0].toUpperCase() + v.slice(1)}
          </Button>
        ))}
      </div>
    </div>
  );
}
const quote = (text: string) => JSON.stringify(text).replaceAll("<", "\\u003c");

function Example({ kind, reset }: { kind: Kind; reset: () => void }) {
  const item = library[kind];
  const [size, setSize] = useState<(typeof sizes)[number]>("medium");
  const [variant, setVariant] = useState<(typeof variants)[number]>("solid");
  const [position, setPosition] =
    useState<(typeof positions)[number]>("center");
  const [align, setAlign] = useState<(typeof alignments)[number]>("start");
  const [trigger, setTrigger] = useState<(typeof triggers)[number]>("icon");
  const [use, setUse] = useState<Use>("models");
  const [place, setPlace] = useState<Place>("inline");
  const composite = trigger === "icon and text";
  const [label, setLabel] = useState(item.label);
  const [disabled, setDisabled] = useState(false);
  const [on, setOn] = useState(true);
  const [long, setLong] = useState(false);
  const [review, setReview] = useState(false);
  const [icons, setIcons] = useState(true);
  const [textSize, setTextSize] = useState("Medium");
  const [shortcuts, setShortcuts] = useState(true);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Quarterly planning");
  const [note, setNote] = useState("");
  const [clicks, setClicks] = useState(0);
  const [copy, setCopy] = useState("");
  const text = label.trim() || item.label;
  const sizeAttr = ' size="' + size + '"';
  const off = disabled ? " disabled" : "";

  const actions: {
    label: string;
    icon: ReactNode;
    iconName: string;
    shortcut: string;
    description?: string;
    disabled?: boolean;
  }[] = [
    {
      label: long
        ? "Rename this conversation and every copy shared with the team"
        : "Rename",
      icon: <Pencil size={16} />,
      iconName: "Pencil",
      shortcut: "R",
    },
    {
      label: "Copy text",
      description: "Plain text, without images",
      icon: <Copy size={16} />,
      iconName: "Copy",
      shortcut: "⌘C",
    },
    { label: "Pin", icon: <Pin size={16} />, iconName: "Pin", shortcut: "P" },
    {
      label: "Delete",
      icon: <Trash2 size={16} />,
      iconName: "Trash2",
      shortcut: "⌫",
      disabled,
    },
  ];
  const items = actions.map((a) => ({
    label: a.label,
    description: a.description,
    icon: icons ? a.icon : undefined,
    shortcut: shortcuts ? a.shortcut : undefined,
    disabled: a.disabled,
    separator: a.iconName === "Trash2",
    onSelect: () => setNote("Selected " + a.label),
  }));

  const chooseSize = {
    label: "Text size",
    panelTitle: "Text size for this view",
    detail: textSize,
    panel: ["Small", "Medium", "Large"].map((size) => ({
      label: size,
      selected: textSize === size,
      onSelect: () => {
        setTextSize(size);
        setNote("Text size · " + size);
      },
    })),
  };
  let imports: string = kind;
  let lead = "";
  let code: string;
  if (kind === "Button")
    code =
      '<Button variant="' +
      variant +
      '"' +
      sizeAttr +
      off +
      ">{" +
      quote(text) +
      "}</Button>";
  else if (kind === "TextField")
    code = "<TextField label={" + quote(text) + "}" + sizeAttr + off + " />";
  else if (kind === "Switch")
    code =
      "<Switch label={" +
      quote(text) +
      "}" +
      (on ? " defaultChecked" : "") +
      off +
      " />";
  else if (kind === "Dialog") {
    imports = "Button, Dialog, TextField";
    lead = 'import { useState } from "react"\n';
    code =
      '(\n    <>\n      <Button variant="outline" onClick={() => setOpen(true)}>Rename</Button>\n      <Dialog open={open} title={' +
      quote(text) +
      "}" +
      (review ? ' initialFocus="content"' : "") +
      ' onClose={() => setOpen(false)}>\n        <TextField label="Name" defaultValue="Quarterly planning" />\n' +
      (long ? effects.map((t) => "        <p>" + t + "</p>\n").join("") : "") +
      '        <footer>\n          <Button variant="quiet" onClick={() => setOpen(false)}>Cancel</Button>\n          <Button onClick={() => setOpen(false)}>Save</Button>\n        </footer>\n      </Dialog>\n    </>\n  )';
  } else if (kind === "SearchList") {
    code = "";
  } else {
    const used = ["Ellipsis", ...(icons ? actions.map((a) => a.iconName) : [])];
    lead =
      'import { useState } from "react"\n' +
      "import { " +
      used.join(", ") +
      ' } from "lucide-react"\n';
    const rows = actions.map(
      (a) =>
        "      { label: " +
        quote(a.label) +
        (a.description ? ", description: " + quote(a.description) : "") +
        (icons ? ", icon: <" + a.iconName + " size={16} />" : "") +
        (shortcuts ? ", shortcut: " + quote(a.shortcut) : "") +
        (a.disabled ? ", disabled: true" : "") +
        (a.iconName === "Trash2" ? ", separator: true" : "") +
        ", onSelect: () => {} },",
    );
    rows.splice(
      -1,
      0,
      '      { label: "Text size", panelTitle: "Text size for this view", detail: textSize, panel: ["Small", "Medium", "Large"].map(size => ({ label: size, selected: size === textSize, onSelect: () => setTextSize(size) })) },',
    );
    code =
      "(\n    <ActionMenu\n      label={" +
      quote(text) +
      '}\n      align="' +
      align +
      '"\n      variant="outline"' +
      sizeAttr +
      (composite
        ? "\n      iconOnly={false}\n      trigger={<><Ellipsis size={16} /><span>More</span></>}"
        : "\n      trigger={<Ellipsis size={16} />}") +
      "\n      items={[\n  " +
      rows.join("\n  ") +
      "\n      ]}\n    />\n  )";
  }
  const snippet =
    kind === "SearchList"
      ? searchCode(use, text, place)
      : lead +
        "import { " +
        imports +
        ' } from "@ghoul/ui"\nimport "@ghoul/ui/style.css"\n\nexport function Example() {\n' +
        (kind === "Dialog"
          ? "  const [open, setOpen] = useState(false)\n"
          : kind === "ActionMenu"
            ? '  const [textSize, setTextSize] = useState("Medium")\n'
            : "") +
        "  return " +
        code +
        "\n}";
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopy("Copied");
    } catch {
      setCopy("Select and copy the code below");
    }
  }
  const closeDialog = (message: string) => {
    setOpen(false);
    setNote(message);
  };
  let preview: ReactNode;
  if (kind === "TextField")
    preview = (
      <TextField
        label={text}
        size={size}
        disabled={disabled}
        placeholder="Enter a value"
      />
    );
  else if (kind === "Switch")
    preview = (
      <Switch
        label={text}
        checked={on}
        onChange={(e) => setOn(e.target.checked)}
        disabled={disabled}
      />
    );
  else if (kind === "Dialog")
    preview = (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Rename
        </Button>
        <Dialog
          open={open}
          title={text}
          initialFocus={review ? "content" : "first"}
          onClose={() => closeDialog("Closed without saving")}
        >
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {long && effects.map((effect) => <p key={effect}>{effect}</p>)}
          <footer>
            <Button
              variant="quiet"
              onClick={() => closeDialog("Closed without saving")}
            >
              Cancel
            </Button>
            <Button
              onClick={() =>
                closeDialog("Saved " + (name.trim() || "untitled"))
              }
            >
              Save
            </Button>
          </footer>
        </Dialog>
      </>
    );
  else if (kind === "SearchList")
    preview = (
      <SearchExample
        key={use + place}
        use={use}
        place={place}
        label={text}
        onNote={setNote}
      />
    );
  else if (kind === "ActionMenu")
    preview = (
      <div className="anchor" data-position={position}>
        <ActionMenu
          align={align}
          label={text}
          variant="outline"
          size={size}
          iconOnly={!composite}
          trigger={
            composite ? (
              <>
                <Ellipsis size={16} />
                <span>More</span>
              </>
            ) : (
              <Ellipsis size={16} />
            )
          }
          items={[...items.slice(0, -1), chooseSize, ...items.slice(-1)]}
        />
      </div>
    );
  else
    preview = (
      <Button
        variant={variant}
        size={size}
        disabled={disabled}
        onClick={() => {
          setClicks((n) => n + 1);
          setNote("Pressed " + (clicks + 1) + (clicks ? " times" : " time"));
        }}
      >
        {text}
      </Button>
    );
  return (
    <main onChange={() => setCopy("")}>
      <div className="heading">
        <div>
          <h1>{item.name}</h1>
          <p>{item.description}</p>
        </div>
        <IconButton
          label="Reset example"
          title="Reset example"
          onClick={reset}
        >
          <RotateCcw size={16} />
        </IconButton>
      </div>
      <section className="workbench" aria-label="Playground">
        <div className="canvas">
          <span className="eyebrow">Preview</span>
          {preview}
          <span className="feedback" role="status">
            {note}
          </span>
        </div>
        <div className="controls" onClick={() => setCopy("")}>
          <TextField
            label={kind === "Dialog" ? "Title" : "Label"}
            value={label}
            placeholder={item.label}
            onChange={(e) => setLabel(e.target.value)}
          />
          {kind === "Button" && (
            <Options
              label="Variant"
              values={variants}
              value={variant}
              onChange={setVariant}
            />
          )}
          {kind === "SearchList" && (
            <>
              <Options
                label="Use case"
                values={uses}
                value={use}
                onChange={(next) => {
                  setUse(next);
                  setLabel(defaults[next].label);
                }}
              />
              <Options
                label="Show in"
                values={places}
                value={place}
                onChange={setPlace}
              />
            </>
          )}
          {kind === "ActionMenu" && (
            <Options
              label="Trigger"
              values={triggers}
              value={trigger}
              onChange={setTrigger}
            />
          )}
          {kind === "ActionMenu" && (
            <Options
              label="Position"
              values={positions}
              value={position}
              onChange={setPosition}
            />
          )}
          {kind === "ActionMenu" && (
            <Options
              label="Align"
              values={alignments}
              value={align}
              onChange={setAlign}
            />
          )}
          {kind !== "Switch" && kind !== "Dialog" && kind !== "SearchList" && (
            <Options
              label="Size"
              values={sizes}
              value={size}
              onChange={setSize}
            />
          )}
          {kind === "ActionMenu" && (
            <>
              <Switch
                label="Icons"
                checked={icons}
                onChange={(e) => setIcons(e.target.checked)}
              />
              <Switch
                label="Shortcuts"
                checked={shortcuts}
                onChange={(e) => setShortcuts(e.target.checked)}
              />
            </>
          )}
          {kind === "Dialog" && (
            <Switch
              label="Start at top"
              checked={review}
              onChange={(e) => setReview(e.target.checked)}
            />
          )}
          {(kind === "Dialog" || kind === "ActionMenu") && (
            <Switch
              label={kind === "Dialog" ? "Long content" : "Long label"}
              checked={long}
              onChange={(e) => setLong(e.target.checked)}
            />
          )}
          {kind !== "Dialog" && kind !== "SearchList" && (
            <Switch
              label={kind === "ActionMenu" ? "Disable Delete" : "Disabled"}
              checked={disabled}
              onChange={(e) => setDisabled(e.target.checked)}
            />
          )}
        </div>
      </section>
      <section className="code">
        <div>
          <span className="eyebrow">React</span>
          <Button size="small" variant="quiet" onClick={copyCode}>
            {copy === "Copied" ? <Check size={14} /> : <Copy size={14} />}
            <span aria-live="polite">{copy || "Copy code"}</span>
          </Button>
        </div>
        <pre>
          <code>{snippet}</code>
        </pre>
      </section>
    </main>
  );
}

function App() {
  const [kind, setKind] = useState<Kind | "Workspace">("Button");
  const [generation, setGeneration] = useState(0);
  const [dark, setDark] = useState(
    () => matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const theme = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <div className="studio" data-ghoul={dark ? "dark" : "light"}>
      <header>
        <div className="brand">
          <svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
            <path
              fill="currentColor"
              d="M3 29V16a15 15 0 0 1 30 0v13q0 6-5 3l-4-3-4 3q-2 2-4 0l-4-3-4 3q-5 3-5-3Z"
            />
            <g fill="var(--gh-surface)">
              <ellipse cx="16" cy="15" rx="2.2" ry="3.4" />
              <ellipse cx="24" cy="15" rx="2.2" ry="3.4" />
            </g>
          </svg>
          Ghoul <span>Studio</span>
        </div>
        <IconButton
          variant="quiet"
          label={theme}
          title={theme}
          onClick={() => setDark(!dark)}
        >
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </IconButton>
      </header>
      <div className="layout">
        <nav aria-label="Components">
          <div className="eyebrow">Components</div>
          {(Object.keys(library) as Kind[]).map((k) => {
            const { icon: Icon, name } = library[k];
            return (
              <Button
                key={k}
                variant="quiet"
                aria-current={kind === k ? "page" : undefined}
                onClick={() => setKind(k)}
              >
                <Icon size={16} />
                {name}
                {kind === k && <ArrowRight size={14} />}
              </Button>
            );
          })}
          <Button
            variant="quiet"
            aria-current={kind === "Workspace" ? "page" : undefined}
            onClick={() => setKind("Workspace")}
          >
            <AppWindow size={16} />
            Workspace{kind === "Workspace" && <ArrowRight size={14} />}
          </Button>
        </nav>
        {kind === "Workspace" ? (
          <WorkspaceExample />
        ) : (
          <Example
            key={kind + generation}
            kind={kind}
            reset={() => setGeneration((n) => n + 1)}
          />
        )}
      </div>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
