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
      <label htmlFor={id} className="block text-xs sm:text-sm font-medium text-silver-200">
        {label}
        {required && <span className="ml-1 text-[#F5C451]">*</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="text-xs text-rose-400">
          {error}
        </p>
      )}
    </div>
  );
}

export const inputBaseClass =
  'w-full rounded-xl bg-[#0D0B08]/65 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-silver-400/70 transition-colors focus:outline-none focus:border-[#F5C451] focus:bg-[#14100B]/80 focus:ring-2 focus:ring-[#F5C451]/25';
