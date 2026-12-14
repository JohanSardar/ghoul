# Ghoul

An independent React UI framework for Rinkie and Hyperthymesia. Studio is its first consumer. The visual direction is provisional.

## Try it

With Node 22.12+ and npm, run `npm ci` and `npm run dev` from this directory. Open the local address printed by Vite. Edit a label, change a size, switch themes or disable the control. Reset restores the example. Copy code produces a React example for projects with React 19 and the package installed.

## Prompting an agent

Describe what you saw, what you wanted, where it should change and what should stay the same. A screenshot and one sentence are enough. You can leave implementation details to the agent.

- **Add** — “Add a menu for choosing a model. Build the reusable menu in Ghoul and keep the model list in Rinkie. Show keyboard and touch behavior in Studio.”
- **Adjust** — “The buttons feel bulky in both apps. Try a more compact size in Studio first. Keep the other sizes available.”
- **Fix** — “Tab skips the search field. Reproduce it, fix the shared control if that’s where the problem is, and show the before and after.”
- **Keep local** — “Make the Rinkie sidebar narrower. Leave Ghoul and Hyperthymesia alone.”
- **Upgrade** — “Try the new Ghoul package in each connected app, show the affected screens and flag any required edits before changing the pinned versions.”

## Responsive workspaces

Use `useWorkspaceLayout` on a flex frame. Attach its `ref` to the frame and pass the actual gap, readable minimum widths and preferred widths. It observes the content box, so an embedded workspace responds to its own space. The same calculation is available as `fitWorkspace` outside React.

Use `nav`, `split` and `side` for the fitted sizes. Navigation folds first, followed by the pair. When `detailOnly` is true, keep the active detail accessible and offer a return to the primary view. Keep editors mounted, preserve their drafts and restore focus when changing visible panes. Provide a drawer when `canDock` is false. Save only explicit choices, never the fitted width.

Position `PaneDivider` at the pane edge. Supply the corresponding fitted size, side, accessible label, resize callback and reset callback. Arrow keys adjust the width, Home and End reach its limits, and Enter or double-click resets it. Try Workspace in Studio while narrowing and widening the window with a draft in progress.

## Controls

`Button`, `IconButton`, `TextField`, `Switch`, `Dialog`, `ActionMenu`, `Popover` and `SearchList`. `Dialog` takes `open`, `title` and `onClose`, which runs for Escape, the close button and a press outside. Put a trailing `<footer>` in its content for the action row. Forms open on the first enabled control. For material to read before a decision, set `initialFocus="content"` to focus the scrollable content at the beginning on every open. `ActionMenu` takes a `label`, a text or icon `trigger` and `items` with `label`, `onSelect` and optional `icon`, `disabled` and `shortcut`. For an icon alongside visible text, pass `iconOnly={false}` so the button fits the text and includes it in its accessible name. The consumer handles the displayed shortcut. Icon examples in Studio also import `lucide-react`.

Set `align="end"` on an `ActionMenu` or `Popover` to align its trailing edge to the button. Use `detail` for a value alongside a menu label, `description` for supporting text below it and `separator: true` to start a group. Set `panelTitle` when a nested menu needs a more specific heading than the parent item. A menu entry with `panel` opens a choice list or renders a function that takes a close callback. Press Escape or Back to return to the parent menu.

For a single choice, set `selected` to a boolean on each option in the set. Ghoul displays a check and exposes each option as a radio menu item. Opening by click, Enter or Space focuses the selected item. The trigger’s up and down arrows open at the last and first items respectively. Omit `selected` for ordinary actions.

`Popover` anchors an interactive panel to a button. Use it to choose something while keeping the rest of the page available. Pass the trigger props to the actual button. Its children mount on open and receive the close function. The first enabled field or button takes focus. Choosing Done or pressing Escape restores focus to the trigger.

```tsx
<Popover label="Text options" align="end" trigger={props => <Button {...props}>Options</Button>}>
  {close => <>
    <Switch label="Wrap text" />
    <footer><Button onClick={close}>Done</Button></footer>
  </>}
</Popover>
```

`SearchList` is a search field above the rows it filters, for choosing a model or running a command. It takes `label`, `query`, `onQuery`, `items` and optional `placeholder` and `empty`. Each item has a stable `id`, `label` and `onSelect`, and optional `detail`, `icon` and `selected`. Filter and order the items yourself. Every item you pass is shown with its text as given. Labels and details wrap, including long words and file names. Focus stays in the field. Up and Down move the highlight and wrap, Page Up and Page Down move a screen, Enter chooses and Escape clears the text before it reaches a surrounding `Dialog`. Keys pressed during IME composition stay with the IME. The highlight starts on the selected item and returns to the first row after each change to the text. The list shrinks to fit the results. Put it directly inside a `Dialog` to keep the field in place as results change. For inline use, align the list to the top of its container. `label` names the field and the list. Begin `placeholder` with the label or repeat it in the dialog title so voice users can say what they see. Each row is named by its `label` alone. `detail` is read as its description.

Rinkie's model picker and command bar each built this list. The command bar returned `scrollIntoView(...)` from `useEffect`. Chrome 159 returns a promise there, so React called it as a cleanup and unmounted the app on the second arrow press. `SearchList` scrolls its own list and never returns a value from an effect.

Switches use `--gh-accent` for the on state. If you supply your own accent, set `--gh-on-accent` for the contrasting knob. It defaults to `--gh-on-action`.

## Use from another project

Run `npm pack -w @ghoul/ui` in Ghoul, then install the resulting tarball in a scratch consumer. Import `@ghoul/ui/style.css` once and import controls from `@ghoul/ui`. For reproducible application builds, pin an artifact available to contributors.

### Design checks

Use standalone solid glyphs for activities, white on dark and dark on light. Preserve the artwork of real app logos. Never put an icon inside a decorative square, tile or ring. IconButton and icon-only ActionMenu always use quiet styling, including when older callers supply another variant. Keep accessible names, hit areas and visible keyboard focus.

Use spacing and type to group rows. Avoid decorative borders and cards inside cards. Keep necessary field boundaries and meaningful chart marks. The CSS check rejects resting fills, borders and shadows on explicit icon selectors such as `.icon`, `.icon-wrapper`, `[data-icon]`, and on explicit nested card selectors such as `.card .summary-card`. Review the rendered result too. Static selectors cannot identify arbitrary wrappers, inline styles or artwork inside SVGs.

Run `npm pack -w @ghoul/checks` and install that archive with `npm install -D <archive>` in the consumer. To share Studio’s import, inline color, dialog and menu checks, add `ghoulRules` after the TypeScript ESLint presets in your flat config.

```js
import { ghoulRules } from "@ghoul/checks";
import ts from "typescript-eslint";

export default [
  ...ts.configs.recommended,
  { files: ["apps/web/**/*.{ts,tsx}"], rules: ghoulRules },
];
```

Run `ghoul-check-css apps/web` in an npm script. Pass source directories whose styles load together in one invocation. The check reports both files when two stylesheets define the same standalone class, including in selector lists. In Rinkie, navigation’s `.rk-row { display: flex }` broke the column alignment of comparison rows that shared the class. The comparison now uses `.rk-rich-row`.

Review the relevant approved study and current first-party product screens before changing a control. [Linear’s desktop refresh](https://linear.app/now/behind-the-latest-design-refresh) shows smaller utility marks, restrained contrast and a compact tab bar. [Notion’s sidebar](https://www.notion.com/help/navigate-with-the-sidebar) shows small unframed icons and quiet rows. Compare a real consumer at matching widths and zoom, with an inspector both open and closed.

The owner rejected a dark folder icon and heavy text on a white rounded secondary button. Keep that pattern out of Ghoul and its consumers. Put secondary commands directly on their row. Use `variant="quiet"` with regular text and a muted stroke icon. Preserve the click area when decreasing the icon size. A primary action, an input showing a value, and visible hover, focus and selection states have distinct roles. The CSS check catches a field fill on a resting secondary button, including a shared button and input selector. Inspect resolved colors, weight and spacing in the real app too.

Use quiet buttons for commands. Keep errors beside the action that failed and make recovery reachable there. The CSS check flags persistent underlines paired with a link or accent color on commands and danger borders around error messages. Links in documents and validation on their inputs remain available.

The owner rejected the colored keyboard outline on the Rinkie thread shortcut. Use `--gh-focus-fill` as the focused control’s inset shadow or `--gh-focus-field` for a neutral line inside an input. Keep labels, focus visibility and system high-contrast cues. The check catches explicit colored outlines, accent and error tokens in outlines, and borders and shadows using these tokens in focus rules. It does not resolve arbitrary custom properties or computed styles. Check the rendered result with a keyboard too.

Scoped selectors such as `.rk-results .rk-row`, pseudo-classes, nested descendants, token-only definitions and same-file media overrides are allowed. The check skips `dist`, `node_modules` and `*.module.css`.

## Maintain

Run `npm run check` for the package and Studio production builds, strict types, lint and rule checks. Studio uses live source in development and the package exports in production. See [agent guidance](AGENTS.md).
