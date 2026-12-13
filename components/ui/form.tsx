import { AlertCircle, Globe } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Field({
  id,
  label,
  help,
  error,
  children,
  className,
  optional,
}: {
  id: string;
  label: ReactNode;
  help?: ReactNode;
  error?: string;
  children: ReactNode;
  className?: string;
  optional?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {optional && <span className="ms-1 font-normal text-fg-3">({optional})</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="field-help field-error" role="alert">
          <AlertCircle size={14} strokeWidth={1.75} aria-hidden="true" />
          {error}
        </p>
      ) : help ? (
        <p id={`${id}-help`} className="field-help">
          {help}
        </p>
      ) : null}
    </div>
  );
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn("input", className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn("input", className)} {...props} />;
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <select className={cn("input", className)} {...props}>
      {children}
    </select>
  );
}

export function Checkbox({ label, id, error, ...props }: { label: ReactNode; id: string; error?: string } & ComponentProps<"input">) {
  return (
    <div>
      <label htmlFor={id} className="flex items-start gap-3 text-sm leading-6 text-fg-2">
        <input id={id} type="checkbox" className="check" aria-invalid={error ? true : undefined} {...props} />
        <span>{label}</span>
      </label>
      {error && (
        <p className="field-help field-error" role="alert">
          <AlertCircle size={14} strokeWidth={1.75} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

/** URL field: leading globe, button inside the field at the end. */
export function UrlField({
  inputProps,
  button,
  invalid,
  className,
}: {
  inputProps: ComponentProps<"input">;
  button: ReactNode;
  invalid?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("url-field", className)} aria-invalid={invalid || undefined}>
      <Globe size={20} strokeWidth={1.75} className="shrink-0 text-fg-3" aria-hidden="true" />
      <input type="text" inputMode="url" autoComplete="url" spellCheck={false} dir="ltr" {...inputProps} />
      {button}
    </div>
  );
}
