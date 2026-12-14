import type { Native, Size } from "./button.js";

export {
  fitWorkspace,
  useWorkspaceLayout,
  PaneDivider,
  type WorkspaceOptions,
  type PaneSize,
} from "./workspace.js";
export { Button, IconButton } from "./button.js";
export { Popover, type PopoverProps } from "./popover.js";
export { Dialog, type DialogProps } from "./dialog.js";
export {
  ActionMenu,
  type ActionMenuItem,
  type ActionMenuProps,
} from "./action-menu.js";
export {
  SearchList,
  type SearchListItem,
  type SearchListProps,
} from "./search-list.js";
type FieldProps = Omit<Native<"input">, "type" | "size"> & {
  label: string;
  type?: "text" | "search" | "email" | "password" | "url" | "tel";
  size?: Size;
};
export function TextField({
  label,
  size = "medium",
  type = "text",
  ...props
}: FieldProps) {
  return (
    <label className="gh-field">
      {label}
      <input {...props} data-size={size} type={type} />
    </label>
  );
}
type SwitchProps = Omit<
  Native<"input">,
  "type" | "role" | "size" | "aria-checked"
> & { label: string };
export function Switch({ label, ...props }: SwitchProps) {
  return (
    <label className="gh-switch">
      <input {...props} type="checkbox" role="switch" />
      {label}
    </label>
  );
}
