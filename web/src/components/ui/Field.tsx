import { forwardRef, useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from "react";

const BOX =
  "flex h-[54px] items-center gap-2.5 rounded-[14px] bg-card px-4 text-base shadow-[inset_0_0_0_1.5px_var(--line)] " +
  "focus-within:shadow-[inset_0_0_0_2px_var(--indigo-2),0_0_0_4px_var(--indigo-soft)]";

type FieldShellProps = { label: string; hint?: ReactNode; error?: ReactNode; id: string; children: ReactNode; className?: string };

function FieldShell({ label, hint, error, id, children, className = "" }: FieldShellProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="label">
        {label}
      </label>
      {children}
      {error ? (
        <span id={`${id}-msg`} className="text-xs font-semibold text-bad">
          {error}
        </span>
      ) : hint ? (
        <span id={`${id}-msg`} className="text-xs text-ink-3">
          {hint}
        </span>
      ) : null}
    </div>
  );
}

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "prefix"> & {
  label: string;
  hint?: ReactNode;
  error?: ReactNode;
  /** Shown before the value, e.g. "+234" or an icon. */
  prefix?: ReactNode;
  /** Use the amount display face (for naira inputs). */
  amount?: boolean;
  wrapperClassName?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, prefix, amount, wrapperClassName, id, className = "", ...rest },
  ref
) {
  const auto = useId();
  const inputId = id ?? auto;
  return (
    <FieldShell label={label} hint={hint} error={error} id={inputId} className={wrapperClassName}>
      <div className={`${BOX} ${error ? "shadow-[inset_0_0_0_2px_var(--bad)]" : ""}`}>
        {prefix ? <span className="flex items-center text-ink-3 [&_svg]:size-5">{prefix}</span> : null}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${inputId}-msg` : undefined}
          className={`min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-ink-3 focus-visible:outline-none ${
            amount ? "amt amt-m" : ""
          } ${className}`}
          {...rest}
        />
      </div>
    </FieldShell>
  );
});

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & { label: string; hint?: ReactNode; error?: ReactNode; wrapperClassName?: string };

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, hint, error, id, className = "", wrapperClassName, children, ...rest },
  ref
) {
  const auto = useId();
  const selectId = id ?? auto;
  return (
    <FieldShell label={label} hint={hint} error={error} id={selectId} className={wrapperClassName}>
      <div className={BOX}>
        <select
          ref={ref}
          id={selectId}
          aria-invalid={error ? true : undefined}
          className={`min-w-0 flex-1 bg-transparent text-ink outline-none focus-visible:outline-none ${className}`}
          {...rest}
        >
          {children}
        </select>
      </div>
    </FieldShell>
  );
});
