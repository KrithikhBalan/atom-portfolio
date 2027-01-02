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
        {label} {required && <span className="text-[#18181B]">*</span>}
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
  'w-full rounded-xl bg-white border border-[#E4E4E7] px-4 py-3 text-sm text-[#0A0A0C] placeholder:text-[#A1A1AA] transition-colors focus:outline-none focus:border-[#18181B] focus:ring-2 focus:ring-[#18181B]/20';
