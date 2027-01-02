import type { ReactNode } from 'react';

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}

export function FormField({ id, label, error, required, children }: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-semibold text-ink-700">
        {label} {required && <span className="text-[#6D4AFF]">*</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-xs text-rose-600 font-medium">
          {error}
        </p>
      )}
    </div>
  );
}

export const inputBaseClass =
  'w-full rounded-xl bg-white border border-[#DCE2F2] px-4 py-3 text-sm text-[#0B1033] placeholder:text-[#8D96B0] transition-colors focus:outline-none focus:border-[#6D4AFF] focus:ring-2 focus:ring-[#6D4AFF]/20';
