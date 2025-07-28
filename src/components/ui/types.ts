// Shared types for the design system
export type Size = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
export type Variant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "neutral";
export type ButtonVariant = "solid" | "outline" | "ghost" | "link";
export type Status = "idle" | "loading" | "success" | "error";

// Common prop interfaces
export interface BaseComponentProps {
  className?: string;
  id?: string;
  "data-testid"?: string;
}

export interface InteractiveComponentProps extends BaseComponentProps {
  disabled?: boolean;
  "aria-label"?: string;
  "aria-describedby"?: string;
}

// Form-specific types
export interface FormFieldProps {
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  name?: string;
}

// Layout types
export interface SpacingProps {
  m?: string | number;
  mt?: string | number;
  mr?: string | number;
  mb?: string | number;
  ml?: string | number;
  mx?: string | number;
  my?: string | number;
  p?: string | number;
  pt?: string | number;
  pr?: string | number;
  pb?: string | number;
  pl?: string | number;
  px?: string | number;
  py?: string | number;
}
