#!/usr/bin/env node
import { readdirSync, readFileSync, realpathSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import {
  transform,
  type CssColor,
  type Declaration,
  type StyleRule,
  type TokenOrValue,
  type SelectorComponent,
} from "lightningcss";

const owners = new Map<string, Map<string, number>>();

function usesToken(values: TokenOrValue[], tokens: string[]): boolean {
  return values.some((v) =>
    v.type === "var"
      ? tokens.includes(v.value.name.ident)
      : v.type === "function" && usesToken(v.value.arguments, tokens),
  );
}

function attribute(c: SelectorComponent, name: string, value: string) {
  return (
    c.type === "attribute" &&
    c.name === name &&
    c.operation?.operator === "equal" &&
    c.operation.value === value
  );
}

const linkStates = [
  "link",
  "any-link",
  "visited",
  "hover",
  "focus",
  "focus-visible",
  "active",
];
function linkOrInteraction(c: SelectorComponent) {
  return (
    (c.type === "type" && c.name === "a") ||
    attribute(c, "role", "link") ||
    (c.type === "pseudo-class" && linkStates.includes(c.kind))
  );
}

const accents = [
  "--accent",
  "--link",
  "--gh-accent",
  "--gh-link",
  "--danger",
  "--gh-danger",
];

// Preserve system high-contrast colors, neutral geometry and transparent resets.
function chromatic(color: CssColor): boolean {
  if (typeof color === "string" || color.type === "currentcolor") return false;
  if (color.type === "light-dark")
    return chromatic(color.light) || chromatic(color.dark);
  if (!color.alpha) return false;
  if ("r" in color) return color.r !== color.g || color.b !== color.g;
  if ("c" in color) return color.c !== 0;
  if ("a" in color) return color.a !== 0 || color.b !== 0;
  if (color.type === "hsl") return color.s !== 0;
  if (color.type === "hwb") return color.w + color.b < 1;
  return false;
}

// Match the control itself, including the old :is(.gh-button, .gh-field input)
// rule. Leave pressed states, primary actions, inputs and child content alone.
function secondaryButton(selector: SelectorComponent[]): boolean {
  const target = selector.slice(
    selector.map((c) => c.type).lastIndexOf("combinator") + 1,
  );
  if (
    target.some(
      (c) =>
        attribute(c, "data-variant", "solid") ||
        attribute(c, "aria-pressed", "true") ||
        attribute(c, "aria-expanded", "true") ||
        attribute(c, "aria-selected", "true") ||
        (c.type === "pseudo-class" && linkStates.includes(c.kind)),
    )
  )
    return false;
  return target.some(
    (c) =>
      (c.type === "class" && c.name === "gh-button") ||
      (c.type === "pseudo-class" &&
        (c.kind === "is" || c.kind === "where") &&
        c.selectors.some(secondaryButton)),
  );
}

function white(c: CssColor) {
  return (
    typeof c !== "string" &&
    c.type === "rgb" &&
    c.alpha === 1 &&
    c.r === 255 &&
    c.g === 255 &&
    c.b === 255
  );
}

function card(c: SelectorComponent) {
  return (
    (c.type === "class" && /(^|-)card$/.test(c.name)) ||
    (c.type === "attribute" && c.name === "data-card")
  );
}

function frameTarget(s: SelectorComponent[]) {
  if (
    s.some(
      (c) =>
        (c.type === "pseudo-class" &&
          [...linkStates, "focus-within"].includes(c.kind)) ||
        ["aria-pressed", "aria-expanded", "aria-selected"].some((a) =>
          attribute(c, a, "true"),
        ),
    )
  )
    return;
  const i = s.map((c) => c.type).lastIndexOf("combinator");
  const subject = s.slice(i + 1);
  if (
    subject.some(
      (c) =>
        (c.type === "class" &&
          /(^|-)icon(-wrapper|-box|-tile)?$/.test(c.name)) ||
        attribute(c, "data-slot", "icon") ||
        (c.type === "attribute" && ["data-icon", "data-app"].includes(c.name)),
    )
  )
    return "icons";
  const parent = s[i - 1];
  if (
    parent?.type === "class" &&
    ["apps", "icons"].includes(parent.name) &&
    subject.some((c) => c.type === "type" && c.name === "span")
  )
    return "icons";
  if (!subject.some(card)) return;
  for (const c of s.slice(0, i + 1).reverse()) {
    if (
      c.type === "combinator" &&
      c.value !== "child" &&
      c.value !== "descendant"
    )
      break;
    if (card(c)) return "nested cards";
  }
}

function visible(color: CssColor) {
  return typeof color === "string" || !("alpha" in color) || color.alpha !== 0;
}

function paintsFrame(d: Declaration) {
  switch (d.property) {
    case "background":
      return d.value.some((v) => visible(v.color) || v.image.type !== "none");
    case "background-color":
      return visible(d.value);
    case "border": {
      const { color, width, style } = d.value;
      return (
        visible(color) &&
        style !== "none" &&
        style !== "hidden" &&
        !(
          width.type === "length" &&
          width.value.type === "value" &&
          width.value.value.value === 0
        )
      );
    }
    case "box-shadow":
      return d.value.length > 0;
    case "unparsed":
      return (
        ["background", "background-color", "border", "box-shadow"].includes(
          d.value.propertyId.property,
        ) &&
        !d.value.value.some(
          (t) =>
            t.type === "token" &&
            t.value.type === "ident" &&
            ["transparent", "none", "initial", "unset", "revert"].includes(
              t.value.value,
            ),
        )
      );
    default:
      return false;
  }
}

function checkFeedback(
  file: string,
  { declarations, selectors, loc }: StyleRule,
) {
  if (!declarations) return;
  const focusing = selectors.some((s) =>
    s.some(
      (c) =>
        c.type === "pseudo-class" &&
        ["focus", "focus-visible", "focus-within"].includes(c.kind),
    ),
  );
  let coloredOutline = false,
    fieldSurface = false;
  let link = false,
    underline = false,
    frame = false;
  const properties = [
    ...(declarations.declarations ?? []),
    ...(declarations.importantDeclarations ?? []),
  ];
  const target = selectors.map(frameTarget).find(Boolean);
  if (target && properties.some(paintsFrame)) {
    console.error(
      `${file}:${loc.line + 1} Keep ${target} unframed. Remove the resting fill, border or shadow.`,
    );
    process.exitCode = 1;
  }
  for (const d of properties) {
    if (d.property === "text-decoration")
      underline = d.value.line.includes("underline");
    if (d.property === "text-decoration-line")
      underline = d.value.includes("underline");
    if (d.property === "outline") coloredOutline ||= chromatic(d.value.color);
    if (d.property === "outline-color") coloredOutline ||= chromatic(d.value);
    if (d.property === "background")
      fieldSurface ||= d.value.some((v) => white(v.color));
    if (d.property === "background-color") fieldSurface ||= white(d.value);
    if (d.property !== "unparsed") continue;
    const { propertyId, value } = d.value;
    const property = propertyId.property;
    if (
      (property === "background" || property === "background-color") &&
      value.length === 1
    )
      fieldSurface ||= usesToken(value, ["--gh-surface", "--raised"]);
    if (
      property === "outline" ||
      property === "outline-color" ||
      (focusing &&
        (property === "border" ||
          property === "border-color" ||
          property === "box-shadow"))
    )
      coloredOutline ||= usesToken(value, accents);

    if (propertyId.property === "color")
      link = usesToken(value, [
        "--link",
        "--accent",
        "--gh-link",
        "--gh-accent",
      ]);
    if (
      propertyId.property === "border" ||
      propertyId.property === "border-color"
    )
      frame = usesToken(value, ["--danger", "--gh-danger"]);
  }
  if (fieldSurface && selectors.some(secondaryButton)) {
    console.error(
      `${file}:${loc.line + 1} Keep secondary commands on their row. Reserve the field surface for inputs.`,
    );
    process.exitCode = 1;
  }
  if (coloredOutline) {
    console.error(
      `${file}:${loc.line + 1} Use a neutral focus surface instead of a colored outline. Keep keyboard focus visible.`,
    );
    process.exitCode = 1;
  }
  if (link && underline && selectors.some((s) => !s.some(linkOrInteraction))) {
    console.error(
      `${file}:${loc.line + 1} Reserve persistent accent underlines for links. Use a quiet button for commands.`,
    );
    process.exitCode = 1;
  }
  if (
    frame &&
    selectors.some((s) => {
      // Look only at the element receiving the frame, not inputs inside an alert.
      const subject = s.slice(
        s.map((c) => c.type).lastIndexOf("combinator") + 1,
      );
      return subject.some(
        (c) =>
          attribute(c, "role", "alert") || attribute(c, "data-tone", "error"),
      );
    })
  ) {
    console.error(
      `${file}:${loc.line + 1} Show errors inline at the failed action without a danger border.`,
    );
    process.exitCode = 1;
  }
}

function checkFile(filename: string) {
  let scopeDepth = 0;
  const stack: StyleRule[] = [];
  transform({
    filename,
    code: readFileSync(filename),
    visitor: {
      Rule(rule) {
        if (rule.type === "scope") scopeDepth++;
        if (rule.type !== "style") return;
        checkFeedback(filename, rule.value);
        // A nested condition or bare & keeps the parent's selector.
        // Nested descendants include a combinator and never count as bases.
        const parent = stack.at(-1);
        const inherits = rule.value.selectors.some(
          (s) => s.length === 1 && s[0].type === "nesting",
        );
        stack.push(parent && inherits ? parent : rule.value);
      },
      RuleExit(rule) {
        if (rule.type === "scope") scopeDepth--;
        if (rule.type === "style") stack.pop();
      },
      Declaration(d) {
        const style = stack.at(-1);
        if (
          scopeDepth ||
          !style ||
          (d.property === "custom" && d.value.name.startsWith("--"))
        )
          return;
        for (const selector of style.selectors) {
          if (selector.length !== 1 || selector[0].type !== "class") continue;
          const { name } = selector[0];
          const locations = owners.get(name) ?? new Map<string, number>();
          if (!locations.has(filename))
            locations.set(filename, style.loc.line + 1);
          owners.set(name, locations);
        }
      },
    },
  });
}

const files = new Set<string>();
function collect(dir: string) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "node_modules" && entry.name !== "dist") collect(file);
    } else if (
      entry.isFile() &&
      file.endsWith(".css") &&
      !file.endsWith(".module.css")
    ) {
      files.add(relative(process.cwd(), file));
    }
  }
}

for (const root of process.argv.slice(2)) {
  if (statSync(root, { throwIfNoEntry: false })?.isDirectory()) {
    collect(realpathSync(root));
  } else {
    console.error(`Expected a source directory, got ${root}.`);
    process.exitCode = 1;
  }
}
if (!files.size) {
  console.error(
    "No global stylesheets found. Usage: ghoul-check-css <source-directory> [...]",
  );
  process.exitCode = 1;
}

for (const file of [...files].sort()) {
  try {
    checkFile(file);
  } catch (error) {
    if (!(error instanceof SyntaxError) || !("loc" in error)) throw error;
    const { line, column } = error.loc as { line: number; column: number };
    console.error(`${file}:${line}:${column} ${error.message}`);
    process.exitCode = 1;
  }
}
for (const [name, locations] of owners) {
  if (locations.size < 2) continue;
  console.error(
    `.${name} has multiple base definitions. Rename one or scope it to its container.`,
  );
  for (const [file, line] of locations) console.error(`  ${file}:${line}`);
  process.exitCode = 1;
}
if (!process.exitCode)
  console.log(
    `Checked ${files.size} stylesheets and ${owners.size} base classes.`,
  );
