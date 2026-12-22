import { ChevronDown } from 'lucide-react';

/** Labelled form control with an optional error message, wired up for screen readers. */
export default function Field({ id, label, error, className = '', select = false, children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="ut-label">
        {label}
      </label>
      <div className="relative">
        {children}
        {select && (
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ut-clay"
          />
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="ut-error">
          {error}
        </p>
      )}
    </div>
  );
}

/** Props to spread on an input so its error state is announced */
export function errorProps(id, error) {
  return error ? { 'aria-invalid': 'true', 'aria-describedby': `${id}-error` } : {};
}
