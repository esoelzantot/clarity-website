import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

type Props = {
  name: string;
  label: string;
  required?: boolean;
  multiline?: boolean;
  icon?: IconName;
  error?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement> & TextareaHTMLAttributes<HTMLTextAreaElement>, "name" | "required">;

/** Field with a floating label, an optional leading icon and its error underneath. */
export function FormField({ name, label, required, multiline, icon, error, ...rest }: Props) {
  const id = `f-${name}`;
  const Tag = multiline ? "textarea" : "input";
  return (
    <div>
      <div className="relative">
        <Tag
          id={id}
          name={name}
          placeholder=" "
          aria-required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn("control", icon && "control-icon")}
          {...rest}
        />
        <label htmlFor={id} className="float-label">
          {label} {required && <b className="font-medium text-accent">*</b>}
        </label>
        {icon && <Icon name={icon} className="pointer-events-none absolute left-[17px] top-[22px] size-5 text-accent" />}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[13px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
