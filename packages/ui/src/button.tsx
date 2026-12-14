import type { ComponentPropsWithRef, ReactNode } from "react";

export type Native<T extends "button" | "input"> = Omit<
  ComponentPropsWithRef<T>,
  "className" | "style" | "children" | "dangerouslySetInnerHTML"
>;
export type Size = "small" | "medium" | "large";
export type Variant = "solid" | "outline" | "quiet";
type ButtonProps = Native<"button"> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};
export function Button({
  variant = "solid",
  size = "medium",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className="gh-button"
      data-variant={variant}
      data-size={size}
    />
  );
}
type IconProps = Omit<ButtonProps, "aria-label"> & { label: string };
export function IconButton({ label, ...props }: IconProps) {
  return <Button {...props} variant="quiet" data-icon="" aria-label={label} />;
}
