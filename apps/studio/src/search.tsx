import { useState, type ReactNode } from "react";
import {
  Activity,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Boxes,
  Brain,
  ChevronDown,
  Clock3,
  FileText,
  FolderOpen,
  Inbox,
  Library,
  Link2,
  MessageSquare,
  Monitor,
  Palette,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  SquarePen,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import {
  Button,
  Dialog,
  Popover,
  SearchList,
  type SearchListItem,
} from "@ghoul/ui";
import { models, providers } from "./catalog";

export const uses = ["models", "commands"] as const;
export const places = ["inline", "dialog", "popover"] as const;
export type Use = (typeof uses)[number];
export type Place = (typeof places)[number];

export const defaults: Record<Use, { label: string; placeholder: string }> = {
  models: { label: "Find a model", placeholder: "Find a model or provider" },
  commands: {
    label: "Search and commands",
    placeholder: "Search conversations, files and commands",
  },
};

// Rinkie's command bar: views first, then conversations, files, routines and,
// once there is text, matching messages and a compose action.
const commands: [string, LucideIcon][] = [
  ["New conversation", SquarePen],
  ["New Rink", Plus],
  ["New group", UsersRound],
  ["Activity", Activity],
  ["Needs you", Inbox],
  ["Library", Library],
  ["Computers", Monitor],
  ["Connections", Link2],
  ["Saved messages", Bookmark],
  ["Mind", FileText],
  ["Current context", BookOpen],
  ["Memory", Brain],
  ["Routines", Clock3],
  ["Setup", SlidersHorizontal],
  ["Appearance", Palette],
  ["Models", Boxes],
  ["Devices", ShieldCheck],
  ["Settings", Settings2],
];
const chats = [
  "Quarterly planning",
  "Atlas onboarding notes",
  "Flight options for the Lisbon offsite in March, including the late return on Sunday",
  "Grocery list",
];
const files = [
  "SOUL.md",
  "roadmap-2027.pdf",
  "invoice_2026_11_final_v3_signed.pdf",
];
const routines = ["Morning brief", "Weekly invoice reminder"];
const messages: [string, string][] = [
  [
    "I compared the three quotes. The second one is cheaper over two years once the installation fee and the maintenance contract are included.",
    "Quarterly planning",
  ],
  ["Can you move the planning review to Thursday?", "Quarterly planning"],
  [
    "https://example.com/a/very/long/link/that/has/no/spaces/at/all/and/keeps/going",
    "Grocery list",
  ],
];

const names = (id: string) => providers[id] ?? id;

export function SearchExample({
  use,
  place,
  label,
  onNote,
}: {
  use: Use;
  place: Place;
  label: string;
  onNote: (note: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [chosen, choose] = useState("openai-codex/gpt-6.3-astra");
  const [open, setOpen] = useState(false);
  const q = query.trim().toLowerCase();
  const has = (s: string) => s.toLowerCase().includes(q);
  const done = (note: string) => {
    setOpen(false);
    onNote(note);
  };

  let items: SearchListItem[];
  let empty: ReactNode;
  const current = models.find((m) => m.id === chosen);
  if (use === "models") {
    const matches = models.filter((m) =>
      has(m.name + " " + m.id + " " + names(m.provider)),
    );
    const ordered =
      current && matches.includes(current)
        ? [current, ...matches.filter((m) => m !== current)]
        : matches;
    items = ordered.map((m) => ({
      id: m.id,
      label: m.name,
      detail: names(m.provider),
      selected: m.id === chosen,
      onSelect: () => {
        choose(m.id);
        done("Selected " + m.name);
      },
    }));
    empty = "No connected model matches.";
  } else {
    const row = (label: string, detail: string, Icon: LucideIcon) => ({
      id: detail + ":" + label,
      label,
      detail,
      icon: <Icon size={16} />,
      onSelect: () => done("Opened " + label),
    });
    items = [
      ...commands
        .filter(([l]) => has(l))
        .map(([l, Icon]) => row(l, "Command", Icon)),
      ...chats.filter(has).map((c) => row(c, "Conversation", MessageSquare)),
      ...files.filter(has).map((f) => row(f, "Library", FolderOpen)),
      ...routines.filter(has).map((r) => row(r, "Routine", Clock3)),
      ...(q
        ? messages
            .filter(([body]) => has(body))
            .map(([body, chat]) => row(body, chat, MessageSquare))
        : []),
      ...(q
        ? [row("Add “" + query + "” to message", "Compose", ArrowUpRight)]
        : []),
    ];
  }

  const list = (close?: () => void) => (
    <SearchList
      label={label}
      placeholder={defaults[use].placeholder}
      query={query}
      onQuery={setQuery}
      items={
        close
          ? items.map((item) => ({
              ...item,
              onSelect: () => {
                item.onSelect();
                close();
              },
            }))
          : items
      }
      empty={empty}
    />
  );
  if (place === "inline") return <div className="search-card">{list()}</div>;
  if (place === "popover")
    return (
      <Popover
        label={label}
        align="end"
        trigger={(props) => (
          <Button {...props} variant="outline" onClick={() => setQuery("")}>
            {use === "models" ? current?.name || "Choose model" : "Search"}{" "}
            <ChevronDown size={14} />
          </Button>
        )}
      >
        {(close) => list(close)}
      </Popover>
    );
  return (
    <>
      {use === "models" ? (
        <Button
          variant="outline"
          aria-haspopup="dialog"
          onClick={() => {
            setQuery("");
            setOpen(true);
          }}
        >
          <span>{current?.name ?? "Choose model"}</span>
          <ChevronDown size={14} />
        </Button>
      ) : (
        <Button
          variant="outline"
          aria-haspopup="dialog"
          onClick={() => {
            setQuery("");
            setOpen(true);
          }}
        >
          <Search size={16} />
          Search
        </Button>
      )}
      <Dialog
        open={open}
        title={use === "models" ? "Choose model" : "Search and commands"}
        onClose={() => done("Closed")}
      >
        {list()}
        {use === "models" && (
          <footer>
            <Button
              size="small"
              variant="quiet"
              onClick={() => done("Manage providers")}
            >
              <Plus size={14} />
              Manage providers
            </Button>
          </footer>
        )}
      </Dialog>
    </>
  );
}

const quote = (text: string) => JSON.stringify(text).replaceAll("<", "\\u003c");

export function searchCode(use: Use, label: string, place: Place) {
  const pop = place === "popover";
  const head = (icons: string) =>
    'import { useState } from "react"\n' +
    icons +
    "import { " +
    (pop ? "Button, Popover, " : "") +
    'SearchList } from "@ghoul/ui"\nimport "@ghoul/ui/style.css"\n\n';
  const select = (action: string) =>
    pop ? "() => { close(); " + action + " }" : "() => " + action;
  const props = (items: string, empty: string) =>
    (pop
      ? "    <Popover label={" +
        quote(label) +
        '} align="end" trigger={props => (\n      <Button {...props} onClick={() => setQuery("")}>Search</Button>\n    )}>\n      {close => (\n'
      : "") +
    "    <SearchList\n      label={" +
    quote(label) +
    "}\n      placeholder=" +
    JSON.stringify(defaults[use].placeholder) +
    "\n      query={query}\n      onQuery={setQuery}\n      items={" +
    items +
    "}" +
    empty +
    "\n    />" +
    (pop ? "\n      )}\n    </Popover>" : "");
  if (use === "models")
    return (
      head("") +
      'const models = [\n  { id: "openai-codex/gpt-6.3-astra", name: "GPT-6.3 Astra", provider: "OpenAI Codex" },\n  { id: "anthropic/claude-opus-5-5", name: "Claude Opus 5.5", provider: "Anthropic" },\n  { id: "google/gemini-3.1-pro-preview", name: "Gemini 3.1 Pro Preview", provider: "Google" },\n]\n\nexport function Example() {\n  const [query, setQuery] = useState("")\n  const [selected, setSelected] = useState(models[0].id)\n  const q = query.trim().toLowerCase()\n  const matches = models.filter((m) =>\n    (m.name + " " + m.id + " " + m.provider).toLowerCase().includes(q),\n  )\n  return (\n' +
      props(
        "matches.map((m) => ({\n        id: m.id,\n        label: m.name,\n        detail: m.provider,\n        selected: m.id === selected,\n        onSelect: " +
          select("setSelected(m.id)") +
          ",\n      }))",
        '\n      empty="No connected model matches."',
      ) +
      "\n  )\n}"
    );
  return (
    head('import { Clock3, MessageSquare, SquarePen } from "lucide-react"\n') +
    'const rows = [\n  { id: "new", label: "New conversation", detail: "Command", icon: <SquarePen size={16} /> },\n  { id: "chat-1", label: "Quarterly planning", detail: "Conversation", icon: <MessageSquare size={16} /> },\n  { id: "routine-1", label: "Morning brief", detail: "Routine", icon: <Clock3 size={16} /> },\n]\n\nexport function Example() {\n  const [query, setQuery] = useState("")\n  const q = query.trim().toLowerCase()\n  const matches = rows.filter((r) => r.label.toLowerCase().includes(q))\n  return (\n' +
    props(
      "matches.map((r) => ({ ...r, onSelect: " +
        select("console.log(r.id)") +
        " }))",
      "",
    ) +
    "\n  )\n}"
  );
}
